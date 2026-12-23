import type { ToolSeoContent } from './types';

export const aiToolSeo: Record<string, ToolSeoContent> = {
  '/llm-json-fixer': {
    seoTitle: 'Dirty JSON Fixer — Repair LLM JSON with Comments, Trailing Commas, and Truncation',
    metaDescription: 'Fix malformed JSON from GPT, Claude, Gemini, and DeepSeek. Extract Markdown fences, strip comments, repair quotes, and pretty-print the result privately in your browser.',
    whatIsHeading: 'What is a dirty JSON fixer for LLM output?',
    whatIs: [
      'A dirty JSON fixer repairs the almost-JSON that language models often return. GPT, Claude, Gemini, DeepSeek, and similar systems are asked for structured objects, then wrap the payload in Markdown fences, add comments, leave trailing commas, quote keys with single quotes, or cut the stream before the last brace. A strict JSON.parse call fails on those documents even when a human can still read the intended object. This page runs a deterministic repair pipeline in the browser so you can recover a usable payload without sending the text to another API.',
      'The first step extracts a candidate document. If the model wrapped the object in a fenced block such as json, javascript, or python, the fixer takes the interior of the first fence. If there is no fence, it searches for the first opening brace or bracket and ignores the surrounding explanation. That matters because chat replies often start with a sentence like here is the payload and end with a follow-up instruction. Extraction keeps the repair focused on the structured region instead of trying to parse prose.',
      'The next steps are mechanical and logged. Single-line and block comments are removed only when they sit outside strings, so a URL such as https://example.com/path stays intact. Single-quoted keys and values become double-quoted JSON strings, including escaped quotes. Unquoted object keys receive quotes. Trailing commas before a closing brace or bracket disappear. Python literals True, False, and None become true, false, and null. Each applied change appears in the repair log so you can see whether the model produced comments, commas, or a mixed dialect.',
      'Streaming responses create a different failure: the last tokens never arrive. When auto-close is enabled, the fixer closes an unterminated string, inserts null after a dangling comma or colon, and then closes any arrays or objects that remain open. That reconstruction is a best-effort recovery for debugging, not a guarantee that the missing fields were empty. Always read the log and compare the repaired object with the original stream before you write the result into a database or a test fixture.',
      'After a successful parse, you can pretty-print with two spaces, pretty-print with four spaces, or minify the document. Copy the output into an editor, a schema generator, or a type generator. If the document is still invalid, the page reports the parser message together with a line and column so you can inspect the remaining defect. The entire pipeline is TypeScript running locally. No model provider, repair API, or analytics endpoint receives the pasted text.',
      'Typical users include application developers who log raw completions, prompt engineers who evaluate structured-output prompts, and support engineers who receive a pasted model answer in a ticket. The tool is also useful in classrooms when students compare JSON with Python dict syntax. Because the fixer is conservative, it does not invent missing keys or rewrite values. It only applies the listed repairs and then asks the platform JSON parser to accept or reject the result.',
      'A practical workflow is to paste the raw completion, load a sample if you want to see the pipeline, keep auto-close on for truncated streams, and read the repair log before copying. If the log shows that comments and trailing commas were removed, update the prompt or the response_format so the next call returns stricter JSON. If auto-close fired, treat the object as incomplete and retry the request or resume the stream. Pair this page with the JSON formatter when you only need indentation, and with the schema generator when you want a contract for the next model call.',
      'Common pitfalls include smart quotes copied from chat apps, Markdown fences that use a language tag other than json, nested comments inside strings that look like comments but are data, and truncated Unicode escapes. The scanner tracks string state so comment markers inside quotes are preserved. It cannot recover a document whose structure is contradictory, such as a closing brace that appears before the matching key. In those cases the error line and column are more useful than another automatic rewrite.',
    ],
    howToHeading: 'How to repair dirty LLM JSON in three steps',
    howToSteps: [
      'Paste the raw model output or load a fenced, Python-style, or truncated sample. Leave auto-close enabled if the stream may have been cut off.',
      'Read the repaired JSON and the repair log. Switch between two-space, four-space, and minified output depending on whether you need to inspect or transport the document.',
      'Copy the result into your editor or the schema generator. If parsing still fails, use the reported line and column to fix the remaining syntax by hand.',
    ],
    faqs: [
      {
        question: 'Does the fixer send my model output to an API?',
        answer: 'No. Extraction, comment stripping, quote repair, and parsing all run in your browser. The page does not upload the pasted completion.',
      },
      {
        question: 'Will comment stripping break URLs inside strings?',
        answer: 'No. The scanner tracks whether it is inside a string, so // and /* sequences that belong to a URL or a sentence stay in the value.',
      },
      {
        question: 'What does auto-close actually change?',
        answer: 'It closes an open string, adds null after a dangling comma or colon, and appends missing closing brackets or braces. It does not invent missing keys.',
      },
      {
        question: 'Can it repair Python dicts with True, False, and None?',
        answer: 'Yes. Single quotes become double quotes, and those Python literals become JSON true, false, and null when they appear outside strings.',
      },
      {
        question: 'Why did a document still fail after the repair log ran?',
        answer: 'Some defects are ambiguous, such as missing commas between values or mismatched braces. The page then shows the parser error with line and column.',
      },
      {
        question: 'Should I minify the repaired JSON?',
        answer: 'Minify when you need a compact payload. Keep pretty-printed output when you are reviewing the repair or pasting the object into documentation.',
      },
    ],
    relatedPaths: ['/json-prettify', '/llm-schema-generator', '/json-to-types', '/sse-stream-parser'],
  },

  '/llm-schema-generator': {
    seoTitle: 'LLM Schema Generator — OpenAI, Claude, Gemini, and JSON Schema from Sample JSON',
    metaDescription: 'Paste sample JSON and generate strict OpenAI structured outputs, Anthropic tool schemas, Gemini responseSchema, and Draft 2020-12 JSON Schema in your browser.',
    whatIsHeading: 'What is an LLM structured output and tool schema generator?',
    whatIs: [
      'An LLM schema generator turns a sample JSON object into the contracts that model providers expect for structured outputs and function calling. Instead of writing nested properties by hand, you paste a representative payload and receive a schema that names types, required fields, and object boundaries. This page emits four formats: OpenAI Structured Outputs, Anthropic Claude tools, Google Gemini responseSchema, and standard JSON Schema Draft 2020-12. Generation stays in the browser, so private sample payloads never leave the machine.',
      'The generator infers types from the sample. Strings, booleans, integers, numbers, arrays, objects, and nulls become schema nodes. Arrays merge item types across elements, which is useful when some records omit an optional key. Nested objects become nested property maps. You can set a schema name and description, require every field, forbid additional properties, and allow nullable types. Those toggles map to the strictness that production tool calls usually need.',
      'OpenAI Structured Outputs wrap the schema in a response_format object with type json_schema, a name, strict true, and the schema itself. In strict mode, nested objects also set additionalProperties to false and list every property as required. That combination is what lets the model return JSON that matches the contract instead of a loosely shaped object. Copy the wrapper into your API request after you confirm the property names.',
      'Anthropic Claude tools use a different envelope: name, description, and input_schema. The input schema is still a JSON Schema object, but it lives under input_schema rather than json_schema.schema. The description should tell the model when to call the tool. Gemini responseSchema uses uppercase type names such as OBJECT, STRING, NUMBER, INTEGER, BOOLEAN, and ARRAY, plus properties and required. The generator converts the inferred types so you do not have to rewrite them by hand.',
      'Draft 2020-12 JSON Schema is the portable baseline. It includes the $schema URI and is useful when you want to validate fixtures, generate types, or share a contract with a backend that is not tied to one model vendor. After you copy a vendor-specific tab, keep the Draft 2020-12 version in the repository as the source of truth, then regenerate the vendor wrappers when the sample changes.',
      'Three presets cover common developer tasks. Lead extraction shows names, emails, scores, and tags. Support ticket classification shows identifiers, priority, category, and a boolean handoff flag. The weather tool sample is a compact argument object for a function call. Load a preset, adjust the toggles, and compare the four tabs. If the sample JSON is invalid, the page reports the parser error and does not emit a schema.',
      'Schema inference cannot see business rules that are absent from the sample. A string that always contains an ISO date is still a string. An identifier that should be a UUID is still a string. Enumerations, minimum lengths, and numeric ranges need a human edit after generation. Treat the output as a first draft that matches the shape of the sample, then tighten it before you ship the prompt or the tool definition.',
      'A reliable workflow is to collect one or two real payloads, repair them first if a model produced dirty JSON, paste the cleaned object here, enable strict mode, and copy the provider tab you need. Keep nullable fields off unless the sample truly contains null or the API may omit a value by sending null. When a field is optional in production, turn off Make all fields required and edit the required array. Pair this tool with the dirty JSON fixer and the JSON-to-types converter when you also need TypeScript, Go, or Zod definitions.',
    ],
    howToHeading: 'How to generate provider-ready schemas',
    howToSteps: [
      'Paste sample JSON or load a lead, ticket, or weather preset. Fix any syntax error before generation.',
      'Set the schema name and description, then choose whether fields are required, whether extra properties are forbidden, and whether null is allowed.',
      'Switch among the OpenAI, Anthropic, Gemini, and JSON Schema tabs, then copy the active output into your API request or repository.',
    ],
    faqs: [
      {
        question: 'Why does OpenAI output wrap the schema?',
        answer: 'Structured Outputs expect response_format with type json_schema and a json_schema object that includes name, strict, and schema.',
      },
      {
        question: 'What does strict mode change?',
        answer: 'Strict mode sets additionalProperties to false and marks properties as required, including nested objects, so the model cannot add undeclared keys.',
      },
      {
        question: 'How is Gemini output different?',
        answer: 'Gemini responseSchema uses uppercase type names such as OBJECT and STRING. Properties and required arrays stay in the same places.',
      },
      {
        question: 'Does the generator upload my sample JSON?',
        answer: 'No. Parsing and schema emission run entirely in the browser.',
      },
      {
        question: 'Can it infer enums or string formats?',
        answer: 'No. It infers JSON types and object shape from the sample. Add enums, formats, and numeric bounds after you copy the schema.',
      },
      {
        question: 'Should every field be required?',
        answer: 'Require every field when the provider strict mode demands it. If production payloads omit keys, turn the toggle off and edit the required list.',
      },
    ],
    relatedPaths: ['/json-to-types', '/llm-json-fixer', '/json-prettify', '/mcp-config-validator'],
  },

  '/sse-stream-parser': {
    seoTitle: 'SSE Stream Parser — Reconstruct OpenAI, Anthropic, and Generic Event Streams',
    metaDescription: 'Paste raw Server-Sent Events logs and reconstruct assistant text, reasoning, tool calls, usage, and a filterable event timeline in your browser.',
    whatIsHeading: 'What is an SSE and LLM stream parser?',
    whatIs: [
      'An SSE stream parser turns a raw Server-Sent Events log into the message a user actually saw. AI APIs and many web backends emit text/event-stream frames with optional event, id, retry, and data fields. OpenAI Chat Completions put tokens in choices[].delta.content. Anthropic Messages emit content_block_delta events. A human reading the raw log sees dozens of JSON fragments. This page reassembles those fragments into assistant text, optional reasoning, tool calls, usage, and a timeline of parsed events.',
      'The parser first splits the log into frames using the SSE blank-line convention. Comment lines that start with a colon are ignored. Multiple data lines in one frame are joined with newlines, matching the SSE specification. Each data payload is parsed as JSON when possible. The special OpenAI sentinel [DONE] marks the end of a chat stream. Generic backends can emit any event name, and those frames still appear in the event list even when they are not model tokens.',
      'For OpenAI Chat Completions, the reconstructor concatenates delta.content, delta.reasoning_content, and streamed tool_calls. Tool call arguments often arrive as partial JSON strings, so the parser appends each fragment and then attempts to parse the assembled arguments. Usage objects on the final chunk are preserved. For the OpenAI Responses API, events such as response.output_text.delta contribute text deltas. The page labels the detected protocol so you can confirm that the log matches the client you used.',
      'Anthropic Messages streams use named events. content_block_start can introduce a text block or a tool_use block. content_block_delta then carries text_delta, thinking_delta, or input_json_delta payloads. message_delta can include usage, and message_stop ends the turn. The reconstructor concatenates text and thinking, and it appends partial JSON for tool inputs. If a log mixes event names with JSON type fields, both are inspected.',
      'The reconstructed view is a readable summary: protocol, completion flag, frame count, assistant text, reasoning if present, assembled tool calls with formatted arguments, and usage. The events view lists each frame with its type and payload, and a filter box narrows the list by event name, id, or data text. Copy buttons export either the reconstructed summary or the parsed frame JSON. Nothing is uploaded; the log stays in the browser.',
      'Developers use this tool when a streaming client drops a token, when a tool call argument fails to parse, or when they need to paste a proxy log into a bug report. It is also useful when comparing two providers, because the same page understands both delta.content and content_block_delta. Students learning SSE can load the generic sample to see event, id, retry, comments, and multi-line data without standing up a server.',
      'Limits are intentional. The parser does not open a network connection and does not replay the stream in real time. It works on a captured log. It cannot recover tokens that were never written to the log. If a frame contains invalid JSON, the raw data is kept so you can inspect it. Binary protocols and WebSocket frames are out of scope. If the model returned dirty JSON as a complete message rather than a stream, use the dirty JSON fixer instead.',
      'A practical debugging sequence is to copy the raw stream from the network panel or server log, paste it here, confirm the protocol label, read the reconstructed text, then open the events view and filter for tool or error frames. If tool arguments are incomplete, look for the last input_json_delta or function.arguments fragment. If usage is missing, check whether the provider only emits usage on the final chunk and whether that chunk was captured. Keep the copied reconstruction next to the client code that consumes the same events.',
    ],
    howToHeading: 'How to reconstruct an SSE or LLM stream',
    howToSteps: [
      'Paste a raw SSE log or load the OpenAI, Anthropic, or generic sample.',
      'Read the reconstructed assistant text, reasoning, tool calls, and usage. Confirm the detected protocol.',
      'Switch to the events view, filter for the frames you care about, and copy either the reconstruction or the parsed JSON.',
    ],
    faqs: [
      {
        question: 'Does the parser connect to OpenAI or Anthropic?',
        answer: 'No. It only reads the log you paste. There is no network call and no API key.',
      },
      {
        question: 'Which OpenAI fields are concatenated?',
        answer: 'Chat Completions use choices[].delta.content, reasoning_content, and tool_calls. Responses API text deltas such as response.output_text.delta are also supported.',
      },
      {
        question: 'How are streamed tool arguments handled?',
        answer: 'Argument fragments are appended in order. The page then tries to parse the assembled string as JSON and shows the formatted object when parsing succeeds.',
      },
      {
        question: 'What does the generic SSE sample demonstrate?',
        answer: 'It shows named events, ids, retry, comment lines, and a frame with more than one data line.',
      },
      {
        question: 'Why is the reconstructed text empty?',
        answer: 'The log may use a protocol the page does not recognize, or the frames may contain only metadata. Open the events view and inspect the raw payloads.',
      },
      {
        question: 'Can I filter the event list?',
        answer: 'Yes. The events view filters by event type, id, or payload text so you can isolate tool calls or error frames.',
      },
    ],
    relatedPaths: ['/llm-json-fixer', '/curl-to-code', '/json-prettify', '/mcp-config-validator'],
  },

  '/mcp-config-validator': {
    seoTitle: 'MCP Config Validator — Lint and Build Cursor, Claude Desktop, and Remote Server JSON',
    metaDescription: 'Validate mcp.json, claude_desktop_config.json, and .cursor/mcp.json. Detect stdio versus HTTP transports, missing fields, and hardcoded secrets in your browser.',
    whatIsHeading: 'What is an MCP and agent config validator?',
    whatIs: [
      'An MCP config validator checks the JSON files that tell a host which Model Context Protocol servers to launch or call. Cursor reads .cursor/mcp.json. Claude Desktop reads claude_desktop_config.json. Many other agent hosts use a similar mcp.json document. The shared shape is a top-level mcpServers object whose keys are server names. Each server is either a local stdio process with a command and args array, or a remote HTTP or SSE endpoint with a url. This page validates that structure, lints common mistakes, and helps you add a server without hand-editing every brace.',
      'Validation starts with JSON parsing. If the document is not valid JSON, the parser message is shown and no further checks run. If the top-level value is not an object, or if mcpServers is missing or not an object, the page reports that structural error. Each server entry must itself be an object. Transport detection looks for a command string to classify stdio, or a url string to classify HTTP or SSE. A server with neither field is an error because the host would not know how to connect.',
      'Stdio servers should provide a non-empty command. When args is present, it must be an array of strings, not a single shell line. Environment maps must use string values. Remote servers need a URL whose protocol is http or https. Headers, when present, follow the same string-map rule as env. These checks catch the mistakes that appear when someone copies a README snippet and leaves args as a string or pastes a websocket URL.',
      'Security warnings look for hardcoded secrets. Values that resemble sk- API keys, ghp_ GitHub tokens, Slack tokens, or Bearer credentials trigger a warning unless they are environment placeholders such as $MCP_TOKEN. The validator does not upload the config, but a committed file with a live token is still a leak. Prefer placeholders and inject secrets from the host environment. Warnings do not mark the config invalid, because some local experiments still use inline values, but they are listed clearly.',
      'Templates cover the common hosts. The Cursor template shows a filesystem stdio server launched with npx. The Claude Desktop template shows a memory server with an env path that uses a placeholder. The uvx template shows a Python tool launched without Node. The remote template shows an HTTPS MCP URL and an Authorization header that references an environment variable. Load a template, edit it, and format the JSON before you copy it back to disk.',
      'The quick server builder adds one stdio or HTTP server and merges it into the current mcpServers object. For stdio you provide a name, command, space-separated arguments, and optional env JSON. For HTTP you provide a name and URL. If the current editor content is invalid JSON, the builder refuses to merge so it does not destroy a half-edited file. After merging, run validation again and read any new issues.',
      'This tool does not start MCP servers and does not speak the protocol. It only inspects configuration. A valid file can still fail at runtime if the command is not installed, the remote server is down, or the host expects extra fields. Use the validator as a preflight check before you restart Cursor or Claude Desktop. Pair it with the JSON formatter when you only need indentation, and with the schema generator when you are defining tool inputs rather than host configuration.',
      'Common pitfalls include trailing commas copied from JavaScript, mcpServers nested under the wrong key, Windows paths with unescaped backslashes, and mixing a command with a url on the same server. Another frequent issue is putting secrets in headers as Bearer tokens copied from a dashboard. Replace those values with placeholders before you share the file. Keep a sanitized example in the repository and store real tokens in the environment or the host secret store.',
    ],
    howToHeading: 'How to validate and extend an MCP config',
    howToSteps: [
      'Paste an existing mcp.json file or load a Cursor, Claude Desktop, uvx, or remote HTTP template.',
      'Read the validation status, server transports, errors, and secret warnings. Format the JSON when the document parses.',
      'Use the builder to add a stdio or HTTP server, validate again, then copy the config into the host file.',
    ],
    faqs: [
      {
        question: 'Which files can I paste?',
        answer: 'Any JSON document that uses a top-level mcpServers object, including Cursor, Claude Desktop, and generic mcp.json files.',
      },
      {
        question: 'How does the validator detect transport?',
        answer: 'A command field means stdio. A url field means HTTP or SSE. A server with neither field is reported as an error.',
      },
      {
        question: 'Why is args required to be an array?',
        answer: 'Hosts spawn the command with an argument list. A single string is ambiguous and often includes shell quoting that the host will not interpret.',
      },
      {
        question: 'Does a secret warning mean the config is invalid?',
        answer: 'No. Warnings highlight hardcoded tokens. The config can still be structurally valid, but you should replace secrets with environment placeholders.',
      },
      {
        question: 'Does this page launch the MCP server?',
        answer: 'No. It only validates and edits JSON. Start the host application to launch or connect to the server.',
      },
      {
        question: 'Is the config uploaded for validation?',
        answer: 'No. Parsing and linting run in your browser. Avoid pasting live production secrets into any shared machine.',
      },
    ],
    relatedPaths: ['/json-prettify', '/llm-schema-generator', '/basic-auth-generator', '/sse-stream-parser'],
  },
};
