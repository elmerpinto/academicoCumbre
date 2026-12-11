import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import fs from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

const execFileAsync = promisify(execFile);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');

const IGNORED_DIRS = new Set(['.git', 'node_modules']);

/**
 * Resuelve una ruta relativa dentro de PROJECT_ROOT evitando traversal o acceso a .git/node_modules.
 */
function resolveSafePath(relativePath) {
  const normalized = relativePath.replace(/\\/g, '/').replace(/^\/+/, '');
  const fullPath = path.resolve(PROJECT_ROOT, normalized);
  const rel = path.relative(PROJECT_ROOT, fullPath);

  if (rel.startsWith('..') || path.isAbsolute(rel)) {
    throw new Error('Ruta fuera del directorio del proyecto.');
  }

  const segments = rel.split(path.sep);
  if (segments.some((seg) => IGNORED_DIRS.has(seg))) {
    throw new Error('Acceso denegado a carpetas internas (.git o node_modules).');
  }

  return fullPath;
}

/**
 * Ejecuta comandos Git de forma segura sin shell intermedio.
 */
async function runGit(args) {
  const { stdout, stderr } = await execFileAsync('git', ['-C', PROJECT_ROOT, ...args], {
    windowsHide: true
  });
  return {
    stdout: stdout.trim(),
    stderr: stderr.trim()
  };
}

/**
 * Lista recursivamente los archivos del proyecto excluyendo .git y node_modules.
 */
async function listProjectFiles(dir = PROJECT_ROOT, prefix = '') {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const results = [];

  for (const entry of entries) {
    if (IGNORED_DIRS.has(entry.name)) continue;
    const relPath = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      const nested = await listProjectFiles(path.join(dir, entry.name), relPath);
      results.push(...nested);
    } else {
      results.push(relPath);
    }
  }

  return results.sort();
}

const server = new McpServer({
  name: 'academico-cumbre-mcp',
  version: '1.0.0'
});

// ============================================================================
// RESOURCES (Contexto de solo lectura)
// ============================================================================

server.registerResource(
  'estructura-portal',
  'portal://estructura',
  {
    title: 'Estructura del Portal Web y Git',
    description: 'Lista los archivos del proyecto, rama activa y repositorio remoto conectado.',
    mimeType: 'text/plain'
  },
  async (uri) => {
    const files = await listProjectFiles();
    let branch = 'desconocida';
    let remote = 'sin remoto';

    try {
      branch = (await runGit(['branch', '--show-current'])).stdout || 'desconocida';
      remote = (await runGit(['remote', 'get-url', 'origin'])).stdout || 'sin remoto';
    } catch {
      // Ignora si Git aún no está disponible
    }

    const summary = [
      `Proyecto: Centro Educativo Horizonte (${PROJECT_ROOT})`,
      `Rama actual: ${branch}`,
      `Remoto origin: ${remote}`,
      '',
      'Archivos:',
      ...files.map((f) => `- ${f}`)
    ].join('\n');

    return {
      contents: [
        {
          uri: uri.href,
          mimeType: 'text/plain',
          text: summary
        }
      ]
    };
  }
);

server.registerResource(
  'html-principal',
  'portal://index',
  {
    title: 'Archivo index.html actual',
    description: 'Contenido completo del documento HTML principal del portal educativo.',
    mimeType: 'text/html'
  },
  async (uri) => {
    const html = await fs.readFile(resolveSafePath('index.html'), 'utf8');
    return {
      contents: [
        {
          uri: uri.href,
          mimeType: 'text/html',
          text: html
        }
      ]
    };
  }
);

// ============================================================================
// TOOLS (Acciones ejecutables por el modelo de IA)
// ============================================================================

server.registerTool(
  'listar_archivos_web',
  {
    title: 'Listar archivos del proyecto',
    description: 'Devuelve la lista de archivos del portal web y el estado actual de Git.'
  },
  async () => {
    const files = await listProjectFiles();
    const status = await runGit(['status', '-s']);
    const branch = await runGit(['branch', '--show-current']);

    return {
      content: [
        {
          type: 'text',
          text: [
            `Rama activa: ${branch.stdout}`,
            `Archivos (${files.length}):`,
            ...files.map((f) => `- ${f}`),
            '',
            `Cambios pendientes en Git:\n${status.stdout || '(ninguno, árbol limpio)'}`
          ].join('\n')
        }
      ]
    };
  }
);

server.registerTool(
  'leer_archivo_web',
  {
    title: 'Leer archivo del portal',
    description: 'Lee el contenido de un archivo dentro del proyecto academicoCumbre.',
    inputSchema: {
      ruta: z.string().min(1).describe('Ruta relativa del archivo, por ejemplo index.html o js/app.js')
    }
  },
  async ({ ruta }) => {
    const targetPath = resolveSafePath(ruta);
    const content = await fs.readFile(targetPath, 'utf8');
    return {
      content: [
        {
          type: 'text',
          text: content
        }
      ]
    };
  }
);

server.registerTool(
  'actualizar_archivo_web',
  {
    title: 'Actualizar archivo del portal',
    description: 'Crea o sobrescribe un archivo del proyecto web (por ejemplo index.html, css/styles.css o js/app.js).',
    inputSchema: {
      ruta: z.string().min(1).describe('Ruta relativa del archivo dentro del proyecto'),
      contenido: z.string().describe('Contenido completo actualizado del archivo')
    }
  },
  async ({ ruta, contenido }) => {
    const targetPath = resolveSafePath(ruta);
    await fs.mkdir(path.dirname(targetPath), { recursive: true });
    await fs.writeFile(targetPath, contenido, 'utf8');
    return {
      content: [
        {
          type: 'text',
          text: `Archivo actualizado correctamente: ${ruta}`
        }
      ]
    };
  }
);

server.registerTool(
  'agregar_aviso_portal',
  {
    title: 'Agregar aviso institucional al portal',
    description: 'Inserta un nuevo comunicado al inicio del arreglo NOTICES en js/app.js.',
    inputSchema: {
      nivel: z.enum(['General', 'Primaria', 'Secundaria']).describe('Nivel educativo al que va dirigido'),
      fecha: z.string().min(3).describe('Fecha visible del aviso, por ejemplo "12 Dic 2026"'),
      titulo: z.string().min(3).describe('Título del comunicado'),
      resumen: z.string().min(5).describe('Resumen breve mostrado en la tarjeta'),
      detalle: z.string().min(5).describe('Detalle completo mostrado al expandir el aviso')
    }
  },
  async ({ nivel, fecha, titulo, resumen, detalle }) => {
    const appPath = resolveSafePath('js/app.js');
    const source = await fs.readFile(appPath, 'utf8');
    const marker = 'const NOTICES = [';

    if (!source.includes(marker)) {
      throw new Error('No se encontró el arreglo NOTICES en js/app.js');
    }

    const newEntry = {
      id: `av-${Date.now()}`,
      level: nivel,
      date: fecha,
      title: titulo,
      summary: resumen,
      detail: detalle
    };

    const formatted = JSON.stringify(newEntry, null, 2)
      .split('\n')
      .map((line) => `    ${line}`)
      .join('\n');

    const updated = source.replace(marker, `${marker}\n${formatted},`);
    await fs.writeFile(appPath, updated, 'utf8');

    return {
      content: [
        {
          type: 'text',
          text: `Aviso "${titulo}" (${nivel}) agregado al portal en js/app.js.`
        }
      ]
    };
  }
);

server.registerTool(
  'publicar_en_github',
  {
    title: 'Publicar cambios en GitHub',
    description: 'Ejecuta git add, git commit y git push en la rama actual (o especificada) hacia origin.',
    inputSchema: {
      mensaje_commit: z.string().min(5).describe('Mensaje semántico del commit, ej. "feat: actualiza banner"'),
      rama: z.string().optional().describe('Rama destino opcional; por defecto usa la rama actual')
    }
  },
  async ({ mensaje_commit, rama }) => {
    const currentBranch = (await runGit(['branch', '--show-current'])).stdout;
    const targetBranch = rama?.trim() || currentBranch;

    if (targetBranch !== currentBranch) {
      await runGit(['checkout', targetBranch]);
    }

    await runGit(['add', '.']);
    const status = (await runGit(['status', '-s'])).stdout;

    if (!status) {
      return {
        content: [
          {
            type: 'text',
            text: `No hay cambios pendientes para confirmar en la rama ${targetBranch}.`
          }
        ]
      };
    }

    const commitRes = await runGit(['commit', '-m', mensaje_commit]);
    const pushRes = await runGit(['push', 'origin', targetBranch]);

    return {
      content: [
        {
          type: 'text',
          text: [
            `Publicado en GitHub (${targetBranch}):`,
            commitRes.stdout,
            pushRes.stderr || pushRes.stdout
          ]
            .filter(Boolean)
            .join('\n')
        }
      ]
    };
  }
);

// ============================================================================
// PROMPTS (Plantillas reutilizables)
// ============================================================================

server.registerPrompt(
  'actualizar_y_publicar',
  {
    title: 'Actualizar portal y publicar en GitHub',
    description: 'Plantilla para aplicar un cambio al portal educativo mediante MCP y subirlo a GitHub.',
    argsSchema: {
      cambio_solicitado: z.string().describe('Descripción del cambio visual o de contenido deseado')
    }
  },
  ({ cambio_solicitado }) => ({
    messages: [
      {
        role: 'user',
        content: {
          type: 'text',
          text: [
            `Usa las herramientas del servidor MCP academico-cumbre-mcp para realizar el siguiente cambio en el portal:`,
            `"${cambio_solicitado}"`,
            `1. Inspecciona los archivos necesarios con leer_archivo_web.`,
            `2. Aplica la modificación con actualizar_archivo_web o agregar_aviso_portal.`,
            `3. Publica los cambios en GitHub usando publicar_en_github con un mensaje de commit semántico.`
          ].join('\n')
        }
      }
    ]
  })
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('Servidor MCP academico-cumbre-mcp iniciado en STDIO.');
}

main().catch((error) => {
  console.error('Error al iniciar el servidor MCP:', error);
  process.exit(1);
});
