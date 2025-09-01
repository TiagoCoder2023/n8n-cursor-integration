import { CursorNode } from './nodes/Cursor/Cursor.node';
import { CursorApi } from './credentials/CursorApi.credentials';

// Exportar o nó e as credenciais para o n8n
export const nodes = [CursorNode];
export const credentials = [CursorApi];

// Configurações adicionais
export const nodeTypes = {
	'cursor': CursorNode,
};

export const credentialTypes = {
	'cursorApi': CursorApi,
};
