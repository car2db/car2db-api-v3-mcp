#!/usr/bin/env node

import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { Car2DBApiClient } from './api-client.js';
import { createMcpServer } from './server.js';

/**
 * Validation of required environment variables
 */
function validateEnv(): {
  apiKey: string;
  referer: string;
  language: string;
} {
  const apiKey = process.env.CAR2DB_API_KEY?.trim() || '';
  const referer = process.env.CAR2DB_REFERER || '';

  if (!referer || referer.trim() === '') {
    console.error('⚠️  WARNING: CAR2DB_REFERER not set');
    console.error('   The Referer header is required by the Car2DB API.');
    console.error('   Set CAR2DB_REFERER to the URL of your project, e.g.: https://yourproject.com');
    console.error('');
  }

  if (!apiKey) {
    console.error('⚠️  WARNING: CAR2DB_API_KEY not set, tools will return an error');
    console.error('   Get a free demo key at: https://car2db.com/api-token-demo/');
    console.error('   Or full access at: https://car2db.com/api/');
    console.error('');
  }

  const language = process.env.CAR2DB_LANGUAGE || 'en-US';

  return { apiKey, referer, language };
}

/**
 * Starting the server in stdio mode
 */
async function runStdioMode(apiClient: Car2DBApiClient): Promise<void> {
  const server = createMcpServer(apiClient);
  const transport = new StdioServerTransport();
  
  await server.connect(transport);
  
  console.error('Car2DB MCP Server running on stdio');
}

/**
 * Main entry point
 */
async function main(): Promise<void> {
  try {
    const config = validateEnv();

    // Creating API client
    const apiClient = new Car2DBApiClient(
      config.apiKey,
      config.referer,
      config.language
    );

    await runStdioMode(apiClient);
  } catch (error) {
    console.error('Fatal error:', error);
    process.exit(1);
  }
}

// Launch
main();
