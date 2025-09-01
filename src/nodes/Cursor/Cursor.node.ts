import {
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	NodeOperationError,
} from 'n8n-workflow';
import axios from 'axios';

export class CursorNode implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Cursor',
		name: 'cursor',
		icon: 'file:cursor.svg',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Interagir com a API do Cursor',
		defaults: {
			name: 'Cursor',
		},
		inputs: ['main'],
		outputs: ['main'],
		credentials: [
			{
				name: 'cursorApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: 'https://api.cursor.sh',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Chat',
						value: 'chat',
					},
					{
						name: 'Code Generation',
						value: 'codeGeneration',
					},
					{
						name: 'Code Review',
						value: 'codeReview',
					},
				],
				default: 'chat',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['chat'],
					},
				},
				options: [
					{
						name: 'Send Message',
						value: 'sendMessage',
						description: 'Enviar uma mensagem para o chat do Cursor',
						action: 'Send a message',
					},
				],
				default: 'sendMessage',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['codeGeneration'],
					},
				},
				options: [
					{
						name: 'Generate Code',
						value: 'generateCode',
						description: 'Gerar código baseado em uma descrição',
						action: 'Generate code',
					},
				],
				default: 'generateCode',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['codeReview'],
					},
				},
				options: [
					{
						name: 'Review Code',
						value: 'reviewCode',
						description: 'Revisar código fornecido',
						action: 'Review code',
					},
				],
				default: 'reviewCode',
			},
			{
				displayName: 'Message',
				name: 'message',
				type: 'string',
				typeOptions: {
					rows: 4,
				},
				displayOptions: {
					show: {
						resource: ['chat'],
						operation: ['sendMessage'],
					},
				},
				default: '',
				placeholder: 'Digite sua mensagem aqui...',
				description: 'A mensagem para enviar ao Cursor',
			},
			{
				displayName: 'Code Description',
				name: 'codeDescription',
				type: 'string',
				typeOptions: {
					rows: 4,
				},
				displayOptions: {
					show: {
						resource: ['codeGeneration'],
						operation: ['generateCode'],
					},
				},
				default: '',
				placeholder: 'Descreva o código que você quer gerar...',
				description: 'Descrição do código a ser gerado',
			},
			{
				displayName: 'Programming Language',
				name: 'programmingLanguage',
				type: 'options',
				displayOptions: {
					show: {
						resource: ['codeGeneration'],
						operation: ['generateCode'],
					},
				},
				options: [
					{ name: 'JavaScript', value: 'javascript' },
					{ name: 'TypeScript', value: 'typescript' },
					{ name: 'Python', value: 'python' },
					{ name: 'Java', value: 'java' },
					{ name: 'C#', value: 'csharp' },
					{ name: 'Go', value: 'go' },
					{ name: 'Rust', value: 'rust' },
					{ name: 'PHP', value: 'php' },
				],
				default: 'javascript',
				description: 'Linguagem de programação para o código gerado',
			},
			{
				displayName: 'Code to Review',
				name: 'codeToReview',
				type: 'string',
				typeOptions: {
					rows: 6,
				},
				displayOptions: {
					show: {
						resource: ['codeReview'],
						operation: ['reviewCode'],
					},
				},
				default: '',
				placeholder: 'Cole o código que você quer revisar aqui...',
				description: 'O código a ser revisado',
			},
			{
				displayName: 'Additional Options',
				name: 'additionalOptions',
				type: 'collection',
				placeholder: 'Add Option',
				default: {},
				options: [
					{
						displayName: 'Temperature',
						name: 'temperature',
						type: 'number',
						typeOptions: {
							minValue: 0,
							maxValue: 2,
							numberStepSize: 0.1,
						},
						default: 0.7,
						description: 'Controla a criatividade da resposta (0 = mais determinística, 2 = mais criativa)',
					},
					{
						displayName: 'Max Tokens',
						name: 'maxTokens',
						type: 'number',
						typeOptions: {
							minValue: 1,
							maxValue: 4000,
						},
						default: 1000,
						description: 'Número máximo de tokens na resposta',
					},
				],
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		for (let i = 0; i < items.length; i++) {
			try {
				const resource = this.getNodeParameter('resource', i) as string;
				const operation = this.getNodeParameter('operation', i) as string;
				const credentials = await this.getCredentials('cursorApi');

				if (!credentials) {
					throw new NodeOperationError(this.getNode(), 'Credenciais da API do Cursor não encontradas');
				}

				let responseData: any;

				if (resource === 'chat' && operation === 'sendMessage') {
					responseData = await this.executeChatOperation(i, credentials);
				} else if (resource === 'codeGeneration' && operation === 'generateCode') {
					responseData = await this.executeCodeGenerationOperation(i, credentials);
				} else if (resource === 'codeReview' && operation === 'reviewCode') {
					responseData = await this.executeCodeReviewOperation(i, credentials);
				}

				returnData.push({
					json: responseData,
					pairedItem: { item: i },
				});
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({
						json: { error: error.message },
						pairedItem: { item: i },
					});
				} else {
					throw error;
				}
			}
		}

		return [returnData];
	}

	private async executeChatOperation(itemIndex: number, credentials: any): Promise<any> {
		const message = this.getNodeParameter('message', itemIndex) as string;
		const additionalOptions = this.getNodeParameter('additionalOptions', itemIndex) as any;

		const requestBody = {
			message,
			temperature: additionalOptions.temperature || 0.7,
			max_tokens: additionalOptions.maxTokens || 1000,
		};

		const response = await axios.post('/v1/chat', requestBody, {
			headers: {
				'Authorization': `Bearer ${credentials.apiKey}`,
			},
		});

		return response.data;
	}

	private async executeCodeGenerationOperation(itemIndex: number, credentials: any): Promise<any> {
		const codeDescription = this.getNodeParameter('codeDescription', itemIndex) as string;
		const programmingLanguage = this.getNodeParameter('programmingLanguage', itemIndex) as string;
		const additionalOptions = this.getNodeParameter('additionalOptions', itemIndex) as any;

		const requestBody = {
			prompt: codeDescription,
			language: programmingLanguage,
			temperature: additionalOptions.temperature || 0.7,
			max_tokens: additionalOptions.maxTokens || 1000,
		};

		const response = await axios.post('/v1/generate', requestBody, {
			headers: {
				'Authorization': `Bearer ${credentials.apiKey}`,
			},
		});

		return response.data;
	}

	private async executeCodeReviewOperation(itemIndex: number, credentials: any): Promise<any> {
		const codeToReview = this.getNodeParameter('codeToReview', itemIndex) as string;
		const additionalOptions = this.getNodeParameter('additionalOptions', itemIndex) as any;

		const requestBody = {
			code: codeToReview,
			temperature: additionalOptions.temperature || 0.7,
			max_tokens: additionalOptions.maxTokens || 1000,
		};

		const response = await axios.post('/v1/review', requestBody, {
			headers: {
				'Authorization': `Bearer ${credentials.apiKey}`,
			},
		});

		return response.data;
	}
}
