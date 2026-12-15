import { describe, expect, it } from 'vitest';
import {
  AgentRegisterSchema,
  TaskFromTemplateRestSchema,
  TaskFromTemplateSchema,
  WebhookRegisterSchema,
  WebhookUpdateRestSchema,
  WebhookUpdateSchema
} from '../src/api/schemas';

describe('record validation after the Zod upgrade', () => {
  it('preserves structured agent metadata', () => {
    const metadata = { flags: [true, false], quota: 4, details: { region: 'local' } };
    const agent = AgentRegisterSchema.parse({ agentId: 'a1', capabilities: ['test'], metadata });
    expect(agent.metadata).toEqual(metadata);
  });

  it.each([TaskFromTemplateSchema, TaskFromTemplateRestSchema])(
    'accepts only string template variables',
    (schema) => {
      const input = { template: 'example', variables: { language: 'en' } };
      expect(schema.parse(input).variables).toEqual(input.variables);
      expect(schema.safeParse({ ...input, variables: { count: 2 } }).success).toBe(false);
    }
  );

  it.each([WebhookRegisterSchema, WebhookUpdateSchema, WebhookUpdateRestSchema])(
    'preserves optional headers and rejects non-string header values',
    (schema) => {
      const input = {
        webhookId: 'example', name: 'demo', url: 'https://example.com/hook', events: ['task.created']
      };
      expect(schema.parse(input).headers).toBeUndefined();
      const headers = { 'X-Example': 'local' };
      expect(schema.parse({ ...input, headers }).headers).toEqual(headers);
      expect(schema.safeParse({ ...input, headers: { 'X-Example': 1 } }).success).toBe(false);
    }
  );
});
