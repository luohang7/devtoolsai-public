import type { ToolSeoContent } from './types';

export const topToolSeo: Record<string, ToolSeoContent> = {
  '/json-prettify': {
    seoTitle: 'JSON Formatter & Viewer — Pretty Print, Validate, and Inspect JSON',
    metaDescription: 'Format, validate, and inspect JSON online. Pretty-print minified payloads, catch syntax errors, and copy readable JSON without installing an editor plugin.',
    whatIsHeading: 'What is a JSON formatter and viewer?',
    whatIs: [
      'A JSON formatter turns compact or messy JSON into a readable, indented document. APIs, logs, browser storage, and configuration files often emit JSON as a single line. That is efficient for machines and painful for people. This JSON viewer pretty-prints objects and arrays, lets you choose indent size, optionally sorts keys, and helps you confirm that a payload is valid before you paste it into code, a ticket, or a test fixture.',
      'Developers keep this page client-side because payloads often contain customer records, internal feature flags, or staging tokens. The formatter parses the document in your browser with JSON5, then writes strict JSON back out. Nothing is uploaded to DevToolsAI or to a remote pretty-printer. That matters on a locked-down laptop, a shared support machine, or any environment where you cannot install an editor plugin just to inspect one response.',
      'A realistic debugging pass looks like this. Copy a minified webhook body such as {"event":"invoice.paid","data":{"id":"inv_2048","amount":1999,"currency":"usd","customer":{"id":"cus_91","email":"dev@example.com"}}}. Paste it into the input. Set indent to 2 or 3 spaces. Leave sort keys off if you need to preserve the original field order for a later diff, or turn sort keys on when you want two environments to line up alphabetically. The output is ordinary JSON, so you can copy it into a test, a README, or the JSON minify tool when you are done reading.',
      'JSON5 parsing is more forgiving than JSON.parse. Trailing commas, comments, unquoted keys, and single-quoted strings can still format. That is useful when a colleague pasted a JavaScript object literal. It is also a trap: the pretty-printed result is rewritten as strict JSON, so comments disappear and keys become double-quoted. If a downstream service requires RFC 8259 JSON, treat a successful format as a cleanup step, then confirm the consumer still accepts the rewritten document.',
      'Common errors are easy to miss in a one-line payload. A missing comma between properties, a truncated response that ends mid-string, smart quotes copied from chat, and a byte-order mark at the start of a file all fail parsing. Duplicate keys are legal in many parsers and the last value usually wins, which can hide a bad merge. After formatting, scan for null where a string was expected, an array that should have been an object, and numbers that lost precision because they were larger than Number.MAX_SAFE_INTEGER.',
      'Troubleshooting starts with the validation message. If the input is empty, paste a document first. If parsing fails, reduce the payload to the first object, fix the reported region, then paste the rest. If the output looks reordered, turn sort keys off. If indent size 0 produces a compact line, that is expected: zero indent still pretty-prints structure without extra spaces. For huge dumps, format a representative slice first so the tab stays responsive.',
      'After you can read the document, continue with a neighboring tool. Minify when you need a compact fixture. Convert to YAML when the next system is Kubernetes or CI. Generate TypeScript, Go, or Zod types when the sample should become a contract. Repair dirty model output with the JSON fixer before you format it. Compare two formatted documents with JSON diff when a config drift is the real question.',
    ],
    howToHeading: 'How to format JSON in three steps',
    howToSteps: [
      'Paste the raw JSON or JSON5-like object into the input panel. Minified API responses, copied log lines, and already indented documents are all acceptable starting points.',
      'Choose indent size and whether keys should be sorted. If the document parses, the formatted JSON appears immediately. If it fails, fix the reported syntax issue and paste again.',
      'Copy the pretty-printed JSON, or continue with minify, YAML conversion, type generation, or a dirty-JSON repair if that is the next step.',
    ],
    faqs: [
      {
        question: 'What is the difference between JSON formatting and JSON validation?',
        answer: 'Formatting changes whitespace and indentation so humans can read the document. Validation checks that the text can be parsed. This viewer does both: it refuses input it cannot parse and pretty-prints the result as strict JSON.',
      },
      {
        question: 'Does this formatter accept comments or trailing commas?',
        answer: 'The parser accepts JSON5, so comments, trailing commas, and some JavaScript object syntax can format. The output is rewritten as strict JSON, which drops comments and normalizes quotes.',
      },
      {
        question: 'Does pretty-printing change the data?',
        answer: 'Indentation and line breaks are insignificant. Sorting keys changes presentation order, not values. JSON5 cleanup can rewrite quotes and remove comments, so review the output before you treat it as the original bytes.',
      },
      {
        question: 'Why does my JSON fail even though it looks correct?',
        answer: 'Common causes include truncated strings, missing commas, smart quotes, and a hidden byte-order mark. Paste a smaller slice, fix the first error, then expand the document again.',
      },
      {
        question: 'Can this JSON viewer handle large payloads?',
        answer: 'Yes, within browser memory. Extremely large documents may feel slower because the entire payload is parsed locally. Format a representative slice first when a dump is huge.',
      },
      {
        question: 'Should I minify JSON after I finish reading it?',
        answer: 'Minify when you need a compact payload for transport or storage. Keep the pretty-printed version for reviews, docs, and debugging.',
      },
    ],
    relatedPaths: ['/json-minify', '/llm-json-fixer', '/json-to-types', '/yaml-to-json-converter', '/json-diff'],
  },

  '/json-minify': {
    seoTitle: 'JSON Minify — Compress JSON by Removing Whitespace',
    metaDescription: 'Minify JSON online by removing unnecessary whitespace. Compress payloads for APIs, configs, and fixtures while keeping the data identical.',
    whatIsHeading: 'What does it mean to minify JSON?',
    whatIs: [
      'JSON minify removes spaces, tabs, and line breaks that are not inside strings. The resulting document is smaller and still valid JSON. Minification is useful when you embed JSON in a URL, store it in a compact fixture, paste a payload into an environment variable, or send a request body that is easier to keep on one line. It is the reverse of pretty-printing: the data stays the same, and only insignificant whitespace disappears.',
      'This page runs entirely in the browser. The minifier parses your input with JSON5 and writes JSON.stringify output with no extra spacing. That local path matters when the document contains customer identifiers, unreleased copy, or a staging secret you do not want to paste into a remote compressor. You can minify on a plane, on a locked-down workstation, or during an incident without installing a CLI.',
      'A concrete example: a pretty-printed feature-flag document with nested objects is easy to edit, then expensive to paste into a chat or a ticket. Minify it, copy the single line, and keep the pretty copy in git. Another common case is a mock response that a test runner stores as a fixture. Minified JSON reduces noise in snapshots while remaining parseable. After you minify, reopen the formatter whenever a human needs to read the payload again.',
      'Because the parser accepts JSON5, a document with comments or trailing commas can still minify. The output is strict JSON, so comments are dropped and keys are double-quoted. That is helpful cleanup, and it is also a behavior change. If you needed to preserve comments, minify is the wrong tool. If a number is larger than JavaScript can represent exactly, parsing can round it. Keep those identifiers as strings in the source document.',
      'Common errors include truncated JSON, a missing closing brace, and a string that contains an unescaped newline. Spaces inside string values are data, so they remain. Unicode characters inside strings remain. A document that is already minified stays minified. If the input is invalid, the tool reports an error instead of guessing. Do not minify HTML, YAML, or JavaScript and expect JSON output.',
      'Troubleshooting is mechanical. Confirm the input is JSON or JSON5, not a log line that wraps JSON in extra text. Remove a UTF-8 BOM if the first character looks invisible. If minify succeeds but a consumer rejects the result, check whether that consumer required comments or a trailing newline. If you need both a readable review copy and a compact transport copy, format first, review, then minify the reviewed document.',
      'Related workflows are short. Format the same document when you need to inspect it. Repair model output before minify if a completion added fences or comments. Convert to YAML or CSV when another team needs a different shape. Diff two minified payloads after you pretty-print both, because a one-line diff hides structure.',
      'Keep a before-and-after habit when minify is part of a release. Save the pretty document in the repository, minify only the copy that travels through an environment variable or a compact fixture, and record which tool produced the line. If a later incident needs a readable payload, format the minified line again instead of reconstructing indentation by hand. That loop is faster than arguing about whether a missing space inside a string was data or formatting.',
    ],
    howToHeading: 'How to minify JSON',
    howToSteps: [
      'Paste pretty-printed, mixed, or already compact JSON into the input area.',
      'Confirm that the document parses. The minified output removes insignificant whitespace and keeps string contents intact.',
      'Copy the compact JSON into your request, config, or fixture. Re-open the formatter later if you need to inspect it again.',
    ],
    faqs: [
      {
        question: 'Does minifying JSON change key order or values?',
        answer: 'A minifier removes whitespace outside of strings. Object keys, array order, numbers, booleans, and null values remain unchanged, unless JSON5 cleanup rewrites quotes or drops comments.',
      },
      {
        question: 'Will minify remove spaces inside strings?',
        answer: 'No. Spaces that belong to a string value are data, not formatting, so they stay in the output.',
      },
      {
        question: 'Is minified JSON faster to parse?',
        answer: 'The size reduction can help transfer time. Parse speed is usually dominated by payload size and parser implementation, not by indentation alone.',
      },
      {
        question: 'Can I minify JSON that contains Unicode?',
        answer: 'Yes. Unicode characters inside strings are preserved. Only insignificant whitespace is removed.',
      },
      {
        question: 'What happens to comments when I minify?',
        answer: 'JSON has no comments. If the JSON5 parser accepted comments, they are omitted from the minified strict JSON output.',
      },
      {
        question: 'Should I store production configs only in minified form?',
        answer: 'Keep a pretty-printed source in version control so reviews stay readable. Minify copies that are transported, embedded, or snapshotted.',
      },
    ],
    relatedPaths: ['/json-prettify', '/llm-json-fixer', '/json-to-types', '/json-diff', '/yaml-to-json-converter'],
  },

  '/jwt-parser': {
    seoTitle: 'JWT Parser & Decoder — Inspect JSON Web Token Header and Payload',
    metaDescription: 'Decode a JWT online and inspect the header, payload, and claims such as exp, iat, iss, and aud. Parse JSON Web Tokens locally in your browser.',
    whatIsHeading: 'What is a JWT parser?',
    whatIs: [
      'A JWT parser splits a JSON Web Token into its three Base64URL parts and decodes the header and payload into readable claims. A JWT usually looks like xxxxx.yyyyy.zzzzz: header, payload, and signature. The header describes the algorithm and token type. The payload carries claims such as subject, issuer, audience, issued-at, not-before, JWT ID, and expiration. The signature protects integrity. Decoding the first two parts does not require the secret, which is why a local inspector is useful during login failures and 401 responses.',
      'This parser runs in your browser. Paste a token from an Authorization header, a cookie, or an OAuth callback, and the page shows each claim with a short description. Because decoding stays local, you can inspect a development token without sending it to a remote debugger. Treat every token as a credential anyway. Prefer a trusted machine, avoid screenshots of live payloads, and rotate the token if it was exposed.',
      'A practical exp debugging session starts by copying the compact token without the Bearer prefix, unless you already stripped it. Read alg and typ in the header. In the payload, find exp, iat, and nbf. Those NumericDate claims are Unix timestamps in seconds, not milliseconds. If exp is 1710000000, convert that value with the date-time converter. If the date lands near 1970, you probably treated seconds as milliseconds. If the date is far in the future, the opposite mistake is likely. Compare exp with the current UTC time, then check whether clock skew or a timezone display made a valid token look expired.',
      'Signature inspection is a separate job. The third segment is not JSON. Changing one character in the header or payload invalidates a correctly verified signature. This page does not verify HS256, RS256, or ES256 signatures, and it does not tell you whether alg none is acceptable. Production systems must verify the signature, algorithm allow-list, issuer, audience, and expiration with a vetted library. Use the decoded claims to form a hypothesis, then confirm it in the application that owns the secret or public key.',
      'Common errors include a truncated token missing a segment, extra whitespace or quotes copied from a log, a Bearer prefix left in place, and Base64URL padding confusion. JWTs usually omit padding. If a decoder elsewhere expects standard Base64, plus and slash may appear instead of hyphen and underscore. Nested JSON inside a claim can look escaped. Custom role or tenant claims are application-specific, so a missing role is not always a parser bug.',
      'Troubleshooting steps: confirm there are exactly two dots, decode header and payload separately with the Base64 tool if you need to see the raw JSON, convert exp and iat, then compare iss and aud with the API you are calling. If login still fails after the claims look right, the problem is usually signature verification, cookie flags, clock skew, or an audience mismatch, not the JSON itself.',
      'After inspection, continue with related tools. Decode a Base64URL segment when you want the raw JSON. Convert timestamps. Hash a sample string when you are comparing digest formats, not JWT signatures. Generate a random token only for opaque identifiers, never as a substitute for a signed JWT.',
    ],
    howToHeading: 'How to decode a JWT',
    howToSteps: [
      'Paste the full JWT, including both dots, into the parser. Strip a Bearer prefix if the value came from an Authorization header.',
      'Read the decoded header and payload. Check alg, typ, exp, iat, nbf, iss, sub, aud, and any custom claims.',
      'Convert Unix timestamps if needed, then verify the signature in your application with the correct secret or public key. Do not trust claims from decode alone.',
    ],
    faqs: [
      {
        question: 'Does decoding a JWT verify the signature?',
        answer: 'No. Decoding only reveals the header and payload. Signature verification requires the secret or public key and must happen on a trusted server.',
      },
      {
        question: 'Is it safe to paste a production JWT into an online parser?',
        answer: 'Treat tokens as credentials. This page decodes locally, but you should still prefer a trusted environment and rotate the token if it was exposed.',
      },
      {
        question: 'Why does my token have three parts?',
        answer: 'Standard JWTs contain a header, payload, and signature separated by dots. If a part is missing, the value may be truncated or may not be a JWT.',
      },
      {
        question: 'What does the exp claim mean?',
        answer: 'exp is the expiration time, usually as a Unix timestamp in seconds. After that moment, a correctly implemented verifier rejects the token.',
      },
      {
        question: 'Why does the expiry date look like 1970?',
        answer: 'JWT NumericDate claims are seconds. If a converter treated exp as milliseconds, the displayed date collapses toward the Unix epoch.',
      },
      {
        question: 'Can this tool create or sign JWTs?',
        answer: 'This page is a parser and decoder. Signing belongs in your identity provider or backend using a vetted JWT library.',
      },
    ],
    relatedPaths: ['/base64-string-converter', '/date-converter', '/hash-text', '/token-generator', '/encryption'],
  },

  '/base64-string-converter': {
    seoTitle: 'Base64 Encode and Decode — Convert Strings Online',
    metaDescription: 'Encode or decode Base64 strings online. Convert text to Base64 and back for APIs, data URLs, basic auth, and debugging.',
    whatIsHeading: 'What is Base64 encoding?',
    whatIs: [
      'Base64 encoding represents binary or text data using a safe alphabet of letters, digits, plus, and slash, with optional padding. It is not encryption. Anyone can decode a Base64 string. Developers use Base64 when a protocol expects text, when they embed small assets in HTML or CSS, or when they inspect values copied from headers, JWTs, Kubernetes secrets, and configuration files.',
      'This converter runs in the browser, which is the right default for secrets-shaped strings. A Kubernetes secret, a Basic auth header, or a JWT segment often looks like random characters ending with equals signs. Decoding it locally reveals JSON, a username and password pair, or plain text without uploading the value. Handle the decoded output as sensitive even though the page itself does not store it.',
      'Standard Base64 and URL-safe Base64 are easy to mix up. Standard encoding uses plus and slash, and it usually pads with equals signs so the length is a multiple of four. URL-safe encoding, also called Base64URL, replaces plus with hyphen and slash with underscore, and many producers omit padding. JWTs use Base64URL. This page has separate URL-safe switches for encode and decode. If decoding fails, toggle the matching switch before you assume the string is corrupt.',
      'A realistic workflow: copy the payload segment of a JWT, enable URL-safe decode, and read the JSON claims. Or encode user:password, then wrap the result in an Authorization Basic header. Or decode a config value that a Helm chart stored as Base64. For files and images, use the Base64 file converter instead, because binary bytes are not always valid text after decoding.',
      'Padding mistakes are the most common failure. A truncated copy that lost the trailing equals signs may still decode if the decoder is lenient, or it may fail. Extra whitespace or line breaks from email wrapping should be trimmed. A string that contains hyphen or underscore is probably URL-safe. A string that contains plus or slash is standard. Mixing the two alphabets produces garbage or an error.',
      'Troubleshooting: trim the input, choose the matching URL-safe switch, confirm the length is plausible, and decode again. If the output is binary noise, the source was probably a file, not a UTF-8 string. If the output is JSON, format it with the JSON viewer. If the output is user:password, treat it as a leaked credential and rotate it.',
      'Remember that Base64 increases size by about one third. It is a transport encoding, not compression and not a security control. If you need confidentiality, use real encryption. If you need a digest, use a hash tool. After decoding, continue with JWT parsing, URL encoding, or Basic auth generation depending on where the string came from.',
      'When you encode, copy the exact bytes you intend to send. A trailing newline in a password field changes the Base64 output and breaks Basic auth. When you decode, copy the entire token, including padding if it is present. If a log truncated the value, decoding the fragment will not recover the missing bytes. Ask for a fresh copy rather than guessing the tail of a secret-shaped string.',
    ],
    howToHeading: 'How to encode or decode Base64',
    howToSteps: [
      'Paste text to encode, or paste a Base64 string to decode. Enable the URL-safe switch when the value uses hyphen and underscore, as JWTs do.',
      'Read the converted output. If decoding fails, check padding, alphabet, whitespace, and whether the source was binary rather than text.',
      'Copy the result into your header, fixture, or debugger. Use the file converter if the source is an image or other binary file.',
    ],
    faqs: [
      {
        question: 'Is Base64 a form of encryption?',
        answer: 'No. Base64 is reversible encoding. It hides nothing from someone who can read the string.',
      },
      {
        question: 'Why does my Base64 string end with equals signs?',
        answer: 'Padding uses equals signs so the encoded length is a multiple of four. Some systems omit padding, especially in Base64URL.',
      },
      {
        question: 'What is the difference between Base64 and Base64URL?',
        answer: 'Base64URL replaces plus with hyphen and slash with underscore so the value is safer in URLs and filenames. JWTs use Base64URL.',
      },
      {
        question: 'Can I decode Kubernetes secrets with this tool?',
        answer: 'Kubernetes stores secret values as Base64. Decoding reveals the original text, so handle the output as sensitive data.',
      },
      {
        question: 'Why did URL-safe decode fail on a normal Base64 string?',
        answer: 'The alphabets differ. Turn the URL-safe switch off for plus and slash, and turn it on for hyphen and underscore.',
      },
      {
        question: 'Does this tool encode files?',
        answer: 'This page is for strings. Use the Base64 file converter when you need to encode or reconstruct a file or image.',
      },
    ],
    relatedPaths: ['/jwt-parser', '/base64-file-converter', '/url-encoder', '/basic-auth-generator', '/hash-text'],
  },

  '/crontab-generator': {
    seoTitle: 'Cron Expression Generator — Build and Validate Crontab Schedules',
    metaDescription: 'Generate and validate cron expressions online. Get a human-readable description of crontab schedules for Linux, CI, and Kubernetes CronJobs.',
    whatIsHeading: 'What is a cron expression generator?',
    whatIs: [
      'A cron expression describes a recurring schedule with five fields: minute, hour, day of month, month, and day of week. Classic examples are 0 9 * * 1-5 for 09:00 on weekdays, and */15 * * * * for every 15 minutes. Cron is used by Linux crontab, CI pipelines, Kubernetes CronJobs, and many SaaS schedulers. The syntax is compact and easy to misread. A misplaced field can run a job every minute instead of once a day.',
      'This generator and validator runs in the browser. You edit the expression, the page checks whether it is valid, and a human-readable description appears so you can confirm the schedule before it reaches production. That local loop is useful when the expression belongs to an internal job name or an unreleased workflow. You do not need to install crontab just to read one line from a pull request.',
      'The five-field table is the core skill. Minute accepts 0-59. Hour accepts 0-23. Day of month accepts 1-31. Month accepts 1-12 or names on some systems. Day of week accepts 0-7, where both 0 and 7 often mean Sunday. An asterisk means every value. A hyphen is a range. A comma is a list. A slash is a step, as in */10. Special strings such as @hourly, @daily, @weekly, @monthly, and @yearly expand to familiar five-field forms. Some platforms add a seconds field or a year field. This tool can validate expressions that include seconds, so always check the dialect your runtime expects before you paste.',
      'Timezone caveats cause most production incidents. Cron does not store a timezone inside the five fields. The daemon, container, or CronJob spec decides whether 0 9 * * * means 09:00 UTC or 09:00 in Asia/Shanghai. Daylight saving changes can skip or repeat an hour. A job written for office hours in one region will fire overnight in another. Kubernetes CronJobs use the kube-controller-manager timezone unless you set spec.timeZone on supported clusters. Confirm both the expression and the runner timezone, then watch the first executions.',
      'Day-of-month and day-of-week interact in surprising ways. On many cron implementations, if both fields are restricted, the job runs when either field matches, not only when both match. That is why 0 0 1 * 1 can fire on the first of the month and on every Monday. Read the human-readable description, then confirm the dialect in your platform docs.',
      'Common errors include six fields pasted into a five-field crontab, Sunday written as 7 on a system that only accepts 0-6, names such as MON used on a parser that wants numbers, and @reboot used on a scheduler that does not support it. Invalid ranges such as 70 minutes fail validation. After a failed parse, simplify to a known pattern, then add one field at a time.',
      'Troubleshooting a missed run: convert the expected fire time with the date-time converter, confirm the host timezone, check whether seconds were required, and read logs for the actual start. A generator cannot replace monitoring. After the expression is right, keep it next to the job in version control and review it like code.',
    ],
    howToHeading: 'How to generate a cron expression',
    howToSteps: [
      'Enter or adjust the cron fields for minute, hour, day, month, and weekday. Include seconds only if your scheduler requires them.',
      'Read the human-readable description and confirm it matches the intended schedule, including timezone assumptions.',
      'Copy the expression into crontab, CI, or a Kubernetes CronJob, then verify the first runs in the runner timezone.',
    ],
    faqs: [
      {
        question: 'How many fields does a cron expression have?',
        answer: 'Classic crontab uses five fields. Some systems add seconds or years. Check your scheduler documentation before you paste the expression.',
      },
      {
        question: 'What does * mean in cron?',
        answer: 'An asterisk means every possible value for that field. For example, * in the hour field means every hour.',
      },
      {
        question: 'Why did my cron job run at the wrong time?',
        answer: 'The host timezone, daylight saving changes, or a six-field dialect are common causes. Confirm both the expression and the scheduler timezone.',
      },
      {
        question: 'What do the five classic fields mean?',
        answer: 'They are minute, hour, day of month, month, and day of week. Steps, ranges, and lists can appear in any of those fields.',
      },
      {
        question: 'Do 0 and 7 both mean Sunday?',
        answer: 'On many crontab implementations, yes. Some parsers accept only 0-6. Prefer 0 for Sunday unless your platform documents otherwise.',
      },
      {
        question: 'Can this tool replace production monitoring?',
        answer: 'No. It helps you write and read expressions. You still need logs and alerts to confirm that jobs actually run.',
      },
    ],
    relatedPaths: ['/date-converter', '/docker-run-to-docker-compose-converter', '/yaml-to-json-converter', '/chmod-calculator', '/regex-tester'],
  },

  '/regex-tester': {
    seoTitle: 'Regex Tester — Test Regular Expressions with Live Matches',
    metaDescription: 'Test regular expressions online with sample text. Debug JavaScript regex patterns, capture groups, and flags before you ship them.',
    whatIsHeading: 'What is a regex tester?',
    whatIs: [
      'A regex tester lets you write a regular expression, apply it to sample text, and see matches immediately. Regular expressions are powerful and unforgiving. A missing escape, a greedy quantifier, or the wrong flag can match too much, too little, or nothing at all. Testing against realistic samples is faster than deploying a pattern and waiting for a bug report.',
      'This tester uses the JavaScript regular expression engine in your browser. Matching stays local, so you can paste log lines, customer identifiers, or internal URLs without sending them to a remote regex service. The page highlights matches, lists capture groups, can generate a sample string from the pattern, and can draw a railroad diagram so the structure is easier to review.',
      'Flags change the result. g finds every match instead of stopping after the first. i ignores case. m makes ^ and $ match line starts and ends, not only the whole string. s lets the dot match newline characters. u enables Unicode mode so astral characters and Unicode property escapes behave correctly. v enables Unicode sets on engines that support it. This tester starts with g, s, and u enabled, which is convenient for document scanning and different from a bare JavaScript literal such as /abc/. Copy the flags you actually tested.',
      'A realistic example: extract ISO dates from logs with \\b\\d{4}-\\d{2}-\\d{2}\\b and the g flag. Capture a request ID with a named group such as (?<id>[A-Za-z0-9_-]+). Validate a slug with ^[a-z0-9]+(?:-[a-z0-9]+)*$. Always include negative samples: empty strings, extra punctuation, Unicode letters, and multiline input. A pattern that works on one happy-path line often fails on the second line of a real log.',
      'Catastrophic backtracking is the performance trap. Nested quantifiers such as (a+)+$, or overlapping alternatives such as (a|a)*b, can explode on a long non-matching string and freeze a tab or a Node process. Prefer possessive-style rewrites, atomic intent, or simpler character classes. Avoid .* when a negated class such as [^"]* is enough. If the tester hangs, stop, simplify the pattern, and test with a shorter sample before you paste a megabyte log.',
      'Common errors include an unescaped dot that matches almost anything, a missing g flag when you expected every match, multiline input tested without m, and a pattern copied from Python or PCRE that uses syntax JavaScript does not share. Lookbehind, named groups, and Unicode property escapes have improved in JavaScript, but other languages still differ. Confirm the dialect before you ship.',
      'Troubleshooting: validate the pattern first, then add flags one at a time, then add edge-case samples. If a group is undefined, the alternative that captured it did not participate. If the whole string matches in the tester but not in code, compare flags and whether the code used ^ and $ without m. Regex is the wrong tool for nested JSON or HTML. Use a parser there, and keep regex for flat text.',
      'Document the final pattern next to tests. Record the flags, two matching samples, and two non-matching samples. A regex that lives only in a chat message will drift. If a later change needs case-insensitive Unicode matching, retest with u and i together, because case folding is not the same for every script. Keep the tester open while you edit the production pattern so a one-character change cannot silently drop a capture group.',
    ],
    howToHeading: 'How to test a regular expression',
    howToSteps: [
      'Enter the pattern and choose the flags you need, such as global, ignore case, multiline, dot-all, or Unicode.',
      'Paste sample text that includes both matching and non-matching examples, including multiline and Unicode cases.',
      'Inspect the matches and capture groups, then refine the pattern until the edge cases behave correctly and the expression stays fast.',
    ],
    faqs: [
      {
        question: 'Which regex dialect does this tester use?',
        answer: 'It uses the JavaScript regular expression engine in your browser. Other languages may treat lookbehind, Unicode, or named groups differently.',
      },
      {
        question: 'What does the global flag do?',
        answer: 'The global flag finds all matches instead of stopping after the first one. It is essential when you scan a whole document.',
      },
      {
        question: 'What do the g, i, m, s, and u flags change?',
        answer: 'g finds every match, i ignores case, m changes ^ and $ to line anchors, s lets dot match newlines, and u enables Unicode mode.',
      },
      {
        question: 'Why does my pattern match more than I expected?',
        answer: 'Quantifiers are greedy by default, and an unescaped dot matches almost any character. Tighten the pattern or make the quantifier lazy.',
      },
      {
        question: 'What is catastrophic backtracking?',
        answer: 'Some patterns with nested or overlapping quantifiers take exponential time on long non-matching input. Simplify the expression and avoid nested repeats.',
      },
      {
        question: 'Can regex parse HTML or JSON reliably?',
        answer: 'Not reliably. Use a real parser for nested languages. Regex is best for flat text patterns.',
      },
    ],
    relatedPaths: ['/regex-memo', '/text-diff', '/slugify-string', '/case-converter', '/json-prettify'],
  },

  '/uuid-generator': {
    seoTitle: 'UUID Generator — Create Random UUID v4 Identifiers Online',
    metaDescription: 'Generate UUID v4 identifiers online. Create one or many universally unique IDs for databases, APIs, tests, and distributed systems.',
    whatIsHeading: 'What is a UUID generator?',
    whatIs: [
      'A UUID is a 128-bit identifier written as 32 hex digits with hyphens, such as 550e8400-e29b-41d4-a716-446655440000. Version 4 UUIDs are generated from random values and are widely used as primary keys, request IDs, and correlation IDs. A UUID generator creates these values quickly so you do not have to invent identifiers by hand.',
      'This page generates identifiers in the browser. You can create one UUID or a batch of up to 50, then copy the list into a seed script, a fixture, or a spreadsheet. Local generation is useful when the IDs will label internal records or unreleased test data. The values are identifiers, not secrets, but there is still no reason to send them through a remote generator.',
      'This tool supports NIL, v1, v3, v4, and v5. NIL is the all-zero UUID used as a sentinel. Version 1 is time-based and historically included a MAC-style node value. Version 4 is random and is the usual default for new records. Versions 3 and 5 are name-based: they hash a namespace UUID plus a name, using MD5 for v3 and SHA-1 for v5. The same namespace and name always produce the same v3 or v5 UUID, which is useful for stable IDs derived from a URL or DNS name. Built-in namespaces cover DNS, URL, OID, and X.500.',
      'UUID v7 is a newer time-ordered format. It puts a Unix timestamp in the high bits so identifiers sort roughly by creation time, which helps B-tree indexes and log correlation. This generator does not emit v7. If you need sortable IDs today, consider ULID, or generate v7 in your application with a library that implements RFC 9562. Do not assume a random v4 will sort by time.',
      'A practical workflow: choose v4, set quantity to 10, copy the list, and paste it into a migration or a mock API. For a stable ID derived from https://example.com/users/42, choose v5, pick the URL namespace, enter the name, and copy the deterministic result. Validate that your database column accepts the hyphenated 36-character form, or strip hyphens if the schema stores 32 hex digits.',
      'Common errors include treating a UUID as a password, mixing uppercase and lowercase in a case-sensitive comparison, truncating the value, and using v1 when you did not want a timestamp or node component. Collision risk for v4 is negligible for ordinary workloads, but the database should still enforce uniqueness. Name-based UUIDs collide only when the namespace and name collide, which is the point.',
      'Troubleshooting: if v3 or v5 fails, confirm the namespace is a valid UUID and the name is not empty. If a consumer rejects the ID, check hyphenation and version nibble. If you needed a secret, use the token generator instead. If you needed a sortable ID, use ULID or an application-side v7 library, then keep this page for random or name-based UUIDs.',
      'Store UUIDs in a type the database can index cleanly. Native UUID columns reject malformed strings early. Text columns accept anything and hide mistakes until a join fails. If an API returns uppercase IDs and your client lowercases them, normalize before comparison. Batch generation is for fixtures and seeds. Production services should generate IDs in process with a vetted library so a copied sample UUID never becomes a real primary key.',
    ],
    howToHeading: 'How to generate UUIDs',
    howToSteps: [
      'Choose NIL, v1, v3, v4, or v5, then set how many identifiers you need. For v3 or v5, provide a namespace UUID and a name.',
      'Generate the identifiers and review the output list. Name-based versions stay stable for the same namespace and name.',
      'Copy one UUID or the full batch into your database seed, test, or API request.',
    ],
    faqs: [
      {
        question: 'Are UUID v4 values guaranteed unique?',
        answer: 'They are unique for practical purposes because the random space is huge. Systems that require a hard guarantee should still enforce uniqueness in the database.',
      },
      {
        question: 'What is the difference between UUID v4 and UUID v7?',
        answer: 'Version 4 is random. Version 7 is time-ordered, which helps indexes and sorting. This generator emits NIL, v1, v3, v4, and v5, not v7.',
      },
      {
        question: 'What is the difference between UUID and ULID?',
        answer: 'UUIDs are widely supported. ULIDs are lexicographically sortable by time, which can help with indexes and log ordering.',
      },
      {
        question: 'When should I use UUID v5 instead of v4?',
        answer: 'Use v5 when the same namespace and name must always produce the same identifier, such as a stable ID derived from a URL.',
      },
      {
        question: 'Can I use a UUID as a secret?',
        answer: 'A UUID is an identifier. Use a dedicated token generator for secrets, and never log credentials.',
      },
      {
        question: 'Why do some UUIDs use uppercase letters?',
        answer: 'Hex digits can be written in either case. Many systems accept both, but lowercase is the common convention.',
      },
    ],
    relatedPaths: ['/ulid-generator', '/token-generator', '/hash-text', '/mac-address-generator', '/password-strength-analyser'],
  },

  '/date-converter': {
    seoTitle: 'Timestamp Converter — Unix Time to Date and ISO 8601',
    metaDescription: 'Convert Unix timestamps to human dates and back. Translate seconds, milliseconds, ISO 8601, and local time zones online.',
    whatIsHeading: 'What is a timestamp converter?',
    whatIs: [
      'A timestamp converter translates between Unix time and human-readable dates. Unix time counts seconds since 1 January 1970 UTC. Logs, JWTs, databases, and APIs often store that number because it is compact and timezone-neutral. People need a converter to see whether 1710000000 is a plausible expiration time or a millisecond value that was treated as seconds.',
      'This date-time converter runs in the browser. Paste a value, and the page detects common formats, then shows the same instant as a locale string, ISO 8601, ISO 9075, RFC 3339, RFC 7231, Unix seconds, millisecond timestamp, UTC string, Mongo ObjectId, and Excel serial date. Local conversion is useful when the timestamp belongs to an internal log or a token claim you do not want to paste into a remote converter.',
      'Seconds versus milliseconds is the first check. Current Unix timestamps in seconds are 10 digits. JavaScript Date.now() returns 13-digit milliseconds. JWT exp and iat claims are seconds. If you paste a 13-digit value into a seconds field, the date jumps tens of thousands of years into the future. If you paste a 10-digit value into a milliseconds field, the date collapses to January 1970. The converter labels Unix timestamp and Timestamp separately so you can copy the unit your API expects.',
      'A realistic JWT debug: copy exp 1735689600, paste it as a Unix timestamp, and read 2025-01-01T00:00:00.000Z in ISO 8601. Compare that instant with now. If the token is expired in UTC but your laptop shows a local evening time, the token is still expired. Display timezone is not the stored instant. Use UTC when systems disagree, and local time when you talk to users.',
      'Other formats appear in real stacks. RFC 7231 looks like an HTTP Date header. RFC 3339 and ISO 8601 are common in JSON APIs. Mongo ObjectIds encode a timestamp in the first four bytes. Excel serial dates count days from a spreadsheet epoch and are easy to misread as ordinary integers. The converter matches these shapes so you do not have to remember each parser.',
      'Common errors include a timezone offset omitted from a local datetime, a date-only string parsed as UTC midnight, and a copied value that includes quotes or a trailing comma from JSON. Invalid dates produce a validation error. If auto-detect picks the wrong format, select the format manually and paste again.',
      'Troubleshooting: count the digits, confirm seconds versus milliseconds, convert to ISO 8601 with a trailing Z, then compare in UTC. For cron incidents, convert the expected fire time and the actual log time into the same zone. After conversion, paste the ISO string into a ticket, or return to the JWT parser with a confirmed expiry.',
      'When two logs disagree, convert both values before you compare them. One system may emit Unix seconds, another RFC 7231, and a third a local datetime without an offset. The converter puts those shapes on one timeline. Copy the ISO 8601 form into the incident note so the next reader does not have to guess the unit. If a timestamp is used as a cache key or a filename, keep the original numeric value as well, because formatting can hide the exact integer the program stored.',
    ],
    howToHeading: 'How to convert a timestamp',
    howToSteps: [
      'Paste a Unix timestamp, millisecond timestamp, ISO string, ObjectId, Excel serial, or another supported date format.',
      'Confirm whether a numeric value is in seconds or milliseconds, then read the UTC and local results in the format list.',
      'Copy the converted date, ISO string, or timestamp into your logs, token debugger, or test fixture.',
    ],
    faqs: [
      {
        question: 'How can I tell seconds from milliseconds?',
        answer: 'Current Unix timestamps in seconds are 10 digits. Millisecond timestamps are 13 digits. If a date lands in 1970 or far in the future, the unit is probably wrong.',
      },
      {
        question: 'What is ISO 8601?',
        answer: 'ISO 8601 is a standard date-time format such as 2026-12-20T08:15:00Z. The trailing Z means UTC.',
      },
      {
        question: 'Does the converter use my local timezone?',
        answer: 'It can show both UTC and local time. Use UTC when you compare systems, and local time when you talk to users.',
      },
      {
        question: 'Why does a JWT expiry look wrong?',
        answer: 'JWT exp is usually in seconds. If you treated it as milliseconds, the date will appear near 1970.',
      },
      {
        question: 'Can this tool read a Mongo ObjectId timestamp?',
        answer: 'Yes. The first four bytes of an ObjectId encode Unix seconds, and the converter can turn that into a readable date.',
      },
      {
        question: 'What is an Excel serial date?',
        answer: 'Spreadsheets often store dates as day counts from an epoch. The converter recognizes that serial form and maps it to a calendar date.',
      },
    ],
    relatedPaths: ['/jwt-parser', '/crontab-generator', '/uuid-generator', '/chronometer', '/text-diff'],
  },

  '/url-encoder': {
    seoTitle: 'URL Encoder and Decoder — Percent-Encode Query Strings',
    metaDescription: 'Encode or decode URL-formatted strings online. Percent-encode query parameters, paths, and form values safely.',
    whatIsHeading: 'What is URL encoding?',
    whatIs: [
      'URL encoding, also called percent-encoding, replaces unsafe characters with a percent sign and two hex digits. Spaces become %20, and reserved characters such as &, =, and ? are escaped when they belong to a value rather than to URL syntax. Without encoding, a query parameter that contains an ampersand can split into two parameters and break an API call.',
      'This encoder and decoder runs in the browser with encodeURIComponent and decodeURIComponent. Paste a query value, a redirect URI, or a log fragment, and copy the result. Local conversion is useful when the string contains an internal path, a search term, or a token-shaped value. The page does not fetch the URL and does not send the text to a remote encoder.',
      'encodeURIComponent is the right default for a single query value. It escapes characters that have meaning in URLs, including /, ?, &, =, and #. encodeURI, which this page does not use, leaves those separators intact because it is meant for a whole URI. If you encode an entire address with encodeURIComponent, https://example.com becomes https%3A%2F%2Fexample.com, which is correct as a nested parameter and wrong as a clickable link. Encode each component, then assemble the URL.',
      'A realistic example: a search value of red & blue must become red%20%26%20blue before it is placed after q=. A redirect URI such as https://app.example.com/callback?next=/billing must itself be encoded when it is nested inside another query string. After a failed OAuth login, decode the callback URL and check whether state or redirect_uri was encoded twice.',
      'Spaces are a frequent source of bugs. %20 is standard percent-encoding. A plus sign often means space in application/x-www-form-urlencoded bodies. decodeURIComponent does not turn plus into space. If a decoded value still shows plus signs where spaces were expected, the producer used form encoding. Unicode is encoded as UTF-8 bytes, then percent-encoded, so a non-English path can look like a long sequence of %E4 values.',
      'Common errors include double encoding, where %20 becomes %2520, incomplete percent sequences such as %2, and decoding a string that was never encoded. Invalid sequences throw, and the page reports that the value cannot be parsed. Decode again only when the result still looks percent-encoded.',
      'Troubleshooting: isolate the component, decode once, inspect the raw value, then encode the component again before you rebuild the URL. Use the URL parser when you need protocol, host, path, and query keys listed separately. Use Base64 when the payload is binary or a JWT segment, because Base64 is a different encoding.',
      'Keep a small checklist for redirect bugs. Decode the outer callback, decode nested redirect_uri or state values, and look for %2520 or %253A, which usually mean double encoding. Then rebuild the URL by encoding each value once. If a plus sign remains after decodeURIComponent, the producer likely used form encoding. Replace plus with space only when the context is a form body, not when plus is a literal character in a search term.',
      'Path segments and query values are not interchangeable. A slash inside a query value must be encoded. A slash that separates path segments must stay literal. Hash fragments are not sent to the server, but they still break if you encode the whole URL and turn # into %23. Encode the piece you are inserting, then paste it into the correct position.',
    ],
    howToHeading: 'How to encode or decode a URL string',
    howToSteps: [
      'Paste the raw component or the percent-encoded string into the matching encode or decode panel.',
      'Review the output. Confirm that you transformed a query value or path segment, not an entire URL that still needs literal separators.',
      'Copy the result into your link, request, or log analysis. Use the URL parser if you need to inspect protocol, host, and query parameters.',
    ],
    faqs: [
      {
        question: 'Should I encode an entire URL or only the query values?',
        answer: 'Encode individual components, especially query values. Encoding the whole URL with encodeURIComponent can escape characters that must remain literal, such as ://.',
      },
      {
        question: 'What is the difference between %20 and + for spaces?',
        answer: '%20 is standard percent-encoding. + often means space in application/x-www-form-urlencoded bodies. decodeURIComponent does not convert + to space.',
      },
      {
        question: 'Does URL encoding handle Unicode?',
        answer: 'Yes. Non-ASCII characters are encoded as UTF-8 bytes, then percent-encoded.',
      },
      {
        question: 'Why did my decoded string still contain percent signs?',
        answer: 'The value may have been encoded twice. Decode again if the result still looks percent-encoded.',
      },
      {
        question: 'What is the difference between encodeURI and encodeURIComponent?',
        answer: 'encodeURIComponent escapes reserved separators and is meant for one component. This page uses encodeURIComponent so query values stay safe.',
      },
      {
        question: 'Is URL encoding the same as Base64?',
        answer: 'No. Percent-encoding makes a string safe inside a URL. Base64 makes binary data safe as text.',
      },
    ],
    relatedPaths: ['/url-parser', '/base64-string-converter', '/html-entities', '/slugify-string', '/utm-link-builder'],
  },

  '/hash-text': {
    seoTitle: 'Hash text — Free Online Crypto Tool',
    metaDescription: 'Hash a text string using MD5, SHA1, SHA256, SHA224, SHA512, SHA384, SHA3 or RIPEMD160. Use the Hash text on DevToolsAI with no install, no account, and client-side processing.',
    whatIsHeading: 'What is a text hash tool?',
    whatIs: [
      'A text hash tool computes a digest of an input string with algorithms such as MD5, SHA-1, SHA-256, SHA-224, SHA-512, SHA-384, SHA-3, and RIPEMD-160. A hash is a one-way fingerprint: the same input always produces the same digest, and a tiny change in the input produces a completely different digest. Developers use hashes to compare files, build cache keys, check integrity, and inspect values copied from logs or APIs.',
      'This page hashes text in the browser with CryptoJS. You paste a string, choose an output encoding, and copy any of the listed digests. Local hashing matters when the input is an internal identifier, a license string, or a payload you are comparing during an incident. The tool does not upload the text. It also does not salt, stretch, or verify passwords. For password storage, use a dedicated password hash such as bcrypt, not a raw SHA-256.',
      'Encoding changes only the presentation of the digest. Hexadecimal is the usual form in docs and checksums. Binary shows the raw bits. Base64 and Base64URL produce shorter text that is convenient in headers or URLs. SHA-256 of hello is always the same bytes. If two systems disagree, first confirm they hashed the same UTF-8 bytes, then confirm they printed the same encoding and letter case.',
      'A realistic example: an API signs a webhook with HMAC-SHA256, but you first need the SHA-256 of the raw body to compare with a published checksum. Paste the exact body, including whitespace, and copy the hex digest. Another example: a cache key is sha256(userId + ":" + resource). Hash the concatenated string and compare it with the key in Redis. If the digest differs, look for a trailing newline or a different Unicode normalization.',
      'MD5 and SHA-1 are still useful as non-security checksums and as identifiers in legacy systems. They are not collision-resistant enough for signatures or certificates. Prefer SHA-256 or SHA-3 for new integrity checks. SHA-3 is a different family from SHA-2, so a SHA3-256 digest will not match a SHA-256 digest of the same input. RIPEMD-160 appears in some older blockchain and checksum workflows.',
      'Common errors include hashing a pretty-printed JSON document when the producer hashed the minified body, hashing a string that included a UTF-8 BOM, and comparing a hex digest with a Base64 digest. Truncated copies are another trap: SHA-256 hex is 64 characters. If your value is shorter, it is not a full SHA-256 digest.',
      'Troubleshooting: normalize line endings, confirm encoding, and hash a known sample such as abc to compare with a published test vector. If you need a keyed hash, use the HMAC generator. If you need password hashing, use bcrypt. If you need to inspect a JWT signature, remember that JWT verification is not the same as hashing the token text.',
      'Record the algorithm and encoding next to every digest you paste into a ticket. A 32-character hex string is MD5-sized, a 40-character hex string is SHA-1-sized, and a 64-character hex string is SHA-256-sized. If a vendor published a Base64 digest, switch the output encoding before you compare. When two files should match, hash the exact bytes each system reads, not a pretty-printed rewrite. A formatter that sorts JSON keys will change the digest even when the parsed object is equivalent.',
    ],
    howToHeading: 'How to hash text',
    howToSteps: [
      'Paste the exact text you want to fingerprint, including spaces and line breaks that belong to the input.',
      'Choose binary, hexadecimal, Base64, or Base64URL output, then read the digest for each algorithm.',
      'Copy the digest you need and compare it with the checksum, cache key, or fixture from the other system.',
    ],
    faqs: [
      {
        question: 'Is a hash the same as encryption?',
        answer: 'No. A hash is one-way. You cannot recover the original text from the digest. Encryption is reversible with a key.',
      },
      {
        question: 'Can I store passwords with SHA-256 from this tool?',
        answer: 'No. Password storage needs a slow, salted password hash such as bcrypt. Raw SHA-256 is too fast for that job.',
      },
      {
        question: 'Why do MD5 and SHA-256 of the same text look different?',
        answer: 'They are different algorithms with different digest sizes. Compare only digests produced by the same algorithm and encoding.',
      },
      {
        question: 'Does whitespace change the hash?',
        answer: 'Yes. A trailing newline or an extra space changes the input bytes, so the digest changes completely.',
      },
      {
        question: 'What is the difference between SHA-256 and SHA-3?',
        answer: 'SHA-256 is part of the SHA-2 family. SHA-3 is a different construction. Their digests are not interchangeable.',
      },
      {
        question: 'When should I use HMAC instead of a plain hash?',
        answer: 'Use HMAC when the digest must prove possession of a secret key, such as a webhook signature. A plain hash only fingerprints the text.',
      },
    ],
    relatedPaths: ['/hmac-generator', '/bcrypt', '/jwt-parser', '/uuid-generator', '/base64-string-converter'],
  },

  '/text-diff': {
    seoTitle: 'Text diff — Free Online Text Tool',
    metaDescription: 'Compare two texts and see the differences between them. Use the Text diff on DevToolsAI with no install, no account, and client-side processing.',
    whatIsHeading: 'What is a text diff tool?',
    whatIs: [
      'A text diff tool compares two documents and highlights insertions, deletions, and unchanged lines. Developers use diffs to review a config change, inspect a generated file, compare two API responses after pretty-printing, or check whether a copy-paste actually changed a snippet. A visual diff is faster than reading two walls of text and guessing which line moved.',
      'This page runs a side-by-side editor in the browser. Paste the original text on the left and the modified text on the right. The comparison stays local, which matters when the documents contain customer data, unreleased copy, or internal hostnames. You do not need git installed just to compare two pasted snippets during an incident or a code review.',
      'A realistic workflow: copy yesterday\'s nginx config and today\'s nginx config, paste them into the two panes, and scan for a changed proxy_pass or a missing header. Another workflow: pretty-print two JSON payloads first, then paste the formatted documents here. Diffing minified JSON on one line hides structure. For JSON-aware comparison, use the JSON diff tool after both documents parse.',
      'Line endings and invisible characters cause noisy diffs. A file saved with CRLF compared against LF can mark every line as changed. Trailing spaces, tabs versus spaces, and a missing final newline also show up. If the diff looks larger than the real edit, normalize line endings and whitespace, then compare again. The tool compares text, not semantic meaning: reordered JSON keys look like changes even when the data is equivalent.',
      'Common errors include pasting a unified git diff into both panes, comparing a rendered page with its HTML source, and expecting the tool to merge the files. This is a viewer, not a merge tool. It will not resolve conflicts or apply a patch. If one pane is empty, every line in the other pane appears added or removed, which is useful for a first look and useless as a review.',
      'Troubleshooting: confirm both panes contain the intended documents, normalize newlines, pretty-print structured data, and ignore generated timestamps if they are not part of the change you care about. If you need to know whether two JSON documents are equivalent regardless of key order, format both with sorted keys or use JSON diff. If you need to test a pattern that extracts the changed lines, use the regex tester on the diff output.',
      'After the comparison, copy the relevant hunk into a ticket or a commit message. Keep secrets out of screenshots. Related tools help with the next step: JSON format and JSON diff for payloads, regex for extracting fields, and case conversion when the only change is capitalization.',
      'Use the diff as a review aid, not as a substitute for tests. A one-line change in a timeout or a feature flag can be more important than a large comment rewrite. Read the surrounding context before you approve. If the documents came from two environments, label which pane is staging and which is production so a reversed paste does not invert the story. When the change is generated SQL, format both queries first so the diff follows clauses instead of a single wrapped line.',
    ],
    howToHeading: 'How to compare two texts',
    howToSteps: [
      'Paste the original document into the left editor and the modified document into the right editor.',
      'Scan the highlighted insertions and deletions. Normalize line endings or pretty-print structured data if the diff is noisier than the real change.',
      'Copy the relevant changed lines into a review, ticket, or commit note. Use JSON diff when key order should not count as a change.',
    ],
    faqs: [
      {
        question: 'Does this text diff upload my documents?',
        answer: 'No. The comparison runs in your browser. The pasted text is not sent to a remote diff service.',
      },
      {
        question: 'Why does every line look changed?',
        answer: 'Different line endings, such as CRLF versus LF, or a fully replaced document can mark every line. Normalize newlines and compare again.',
      },
      {
        question: 'Can this tool merge two files?',
        answer: 'No. It only shows differences. Use git or another merge tool when you need to combine edits.',
      },
      {
        question: 'Should I pretty-print JSON before diffing?',
        answer: 'Yes. Minified JSON hides structure. Format both documents first, or use the JSON diff tool for a structured comparison.',
      },
      {
        question: 'Does key order matter in a text diff?',
        answer: 'Yes. A text diff compares characters and lines. Reordered JSON keys appear as changes even if the parsed data is equal.',
      },
      {
        question: 'Can I compare code as well as prose?',
        answer: 'Yes. The editor compares any text, including source code, configs, logs, and plain notes.',
      },
    ],
    relatedPaths: ['/json-diff', '/json-prettify', '/regex-tester', '/case-converter', '/sql-prettify'],
  },

  '/ipv4-subnet-calculator': {
    seoTitle: 'IPv4 subnet calculator — Free Online Network Tool',
    metaDescription: 'Parse your IPv4 CIDR blocks and get all the info you need about your subnet. Use the IPv4 subnet calculator on DevToolsAI with no install, no account, and client-side processing.',
    whatIsHeading: 'What is an IPv4 subnet calculator?',
    whatIs: [
      'An IPv4 subnet calculator parses an address and prefix, then reports the network mask, wildcard mask, network address, first and last usable hosts, broadcast address, and block size. Network engineers, SREs, and backend developers use it when they size a VPC, write a firewall rule, or check whether two hosts share a subnet. CIDR notation such as 192.168.0.1/24 is compact, and it is easy to miscount hosts by hand.',
      'This calculator runs in the browser with a local netmask parser. You enter an address such as 192.168.0.1/24, and the page shows the derived fields. You can step to the previous or next block of the same size. Local calculation is enough for planning and incident notes. The tool does not scan the network and does not send the address to a remote IP service.',
      'Prefix length decides capacity. A /24 has 256 addresses, 254 usable hosts, mask 255.255.255.0, and wildcard 0.0.0.255. A /28 has 16 addresses and 14 usable hosts, mask 255.255.255.240. A /32 is a single host. A /31 is a two-address point-to-point link under RFC 3021 and has no traditional broadcast. Subtract two from the block size for ordinary subnets because the network address and broadcast address are reserved. Forgetting that subtraction is the usual off-by-two mistake.',
      'A realistic example: you need a subnet for 20 hosts. A /27 has 32 addresses and 30 usable hosts, so it fits. A /28 has only 14 usable hosts, so it does not. Enter 10.0.4.0/27 and confirm first address 10.0.4.1, last address 10.0.4.30, and broadcast 10.0.4.31. Then step to the next block, 10.0.4.32/27, when you allocate the neighboring subnet.',
      'The calculator also shows the address class for the network base and a binary view of the mask. Classful A, B, and C labels are historical. Modern networks use CIDR, so treat the class as a hint, not as a routing rule. Private ranges such as 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16 are still the usual choices for internal addressing.',
      'Common errors include a missing prefix, an octet larger than 255, a prefix outside 0-32, and confusing the host address with the network address. 192.168.0.1/24 belongs to network 192.168.0.0/24. Entering 192.168.0.1 without a mask may parse as a single host, depending on the input. Always include the prefix you intend.',
      'Troubleshooting: confirm dotted-decimal form, add the CIDR prefix, read usable host count rather than total size, and check whether /31 or /32 is intentional. Use the IPv4 address converter when you need binary, integer, or hex forms. Use the range expander when you have a start and end address instead of a CIDR block.',
      'Plan neighboring blocks before you assign gateways. After you confirm 10.0.4.0/27, the next block of the same size starts at 10.0.4.32. Overlapping allocations are a common cause of mysterious routing. Write the network address, prefix, first host, last host, and broadcast into the change ticket. If a firewall vendor wants a wildcard mask, copy that field instead of inverting the netmask by hand. Recalculate after any prefix change, because a /24 split into /28 blocks creates sixteen smaller networks, not four.',
    ],
    howToHeading: 'How to calculate an IPv4 subnet',
    howToSteps: [
      'Enter an IPv4 address with a CIDR prefix, such as 192.168.0.1/24.',
      'Read the mask, network, first and last host, broadcast, and block size. Step to the previous or next block if you are allocating neighbors.',
      'Copy the fields you need into a firewall rule, VPC plan, or incident note, and confirm usable host count against the number of devices.',
    ],
    faqs: [
      {
        question: 'How many usable hosts are in a /24 versus a /28?',
        answer: 'A /24 has 256 addresses and 254 usable hosts. A /28 has 16 addresses and 14 usable hosts. Network and broadcast addresses are reserved on ordinary subnets.',
      },
      {
        question: 'What is the difference between a netmask and a wildcard mask?',
        answer: 'A netmask marks network bits with ones, such as 255.255.255.0. A wildcard mask inverts those bits, such as 0.0.0.255, and is common in ACLs.',
      },
      {
        question: 'Why is 192.168.0.1/24 not the network address?',
        answer: 'The /24 network address is 192.168.0.0. The .1 address is usually the first usable host or a gateway.',
      },
      {
        question: 'Do /31 and /32 have broadcast addresses?',
        answer: 'A /32 is one host. A /31 point-to-point link uses both addresses and has no traditional broadcast.',
      },
      {
        question: 'Does this calculator scan my network?',
        answer: 'No. It only parses the address and prefix you type. It does not send probes or upload the input.',
      },
      {
        question: 'Should I still use IP address classes?',
        answer: 'Class labels are historical. Plan and route with CIDR prefixes. Use the class field only as a rough hint.',
      },
    ],
    relatedPaths: ['/ipv4-address-converter', '/ipv4-range-expander', '/ipv6-ula-generator', '/mac-address-generator'],
  },

  '/yaml-to-json-converter': {
    seoTitle: 'YAML to JSON Converter — Parse YAML and Export JSON',
    metaDescription: 'Convert YAML to JSON online. Parse Kubernetes, CI, and app configs into JSON for APIs, scripts, and validators.',
    whatIsHeading: 'What is a YAML to JSON converter?',
    whatIs: [
      'A YAML to JSON converter parses a YAML document and emits equivalent JSON. This is useful when a tool, API, or script only accepts JSON, while your source of truth is a YAML config. Kubernetes manifests, Docker Compose files, OpenAPI documents, and CI pipelines are commonly stored as YAML and later consumed by JSON-based validators or dashboards.',
      'This converter runs in the browser. Paste YAML, and the page parses it with merge enabled, then pretty-prints JSON with three-space indent. Local conversion matters when the manifest contains internal hostnames, image names, or secret references. The tool does not upload the document. After conversion, you can copy the JSON into a validator, a script, or the JSON formatter.',
      'A realistic example: a Compose service with image, ports, volumes, and environment becomes a JSON object with the same keys. A Kubernetes Deployment becomes nested objects and arrays. Once the document is JSON, many languages can parse it with a standard library. If conversion fails, the YAML needs repair before it reaches production. Tabs used as indentation, missing spaces after colons, and inconsistent list markers are frequent causes.',
      'YAML features that JSON cannot represent need attention. Comments disappear. Anchors and aliases are expanded into repeated values because this parser merges them. Implicit typing can surprise you: unquoted yes, no, on, and off may become booleans, and unquoted numbers become numbers. Quote values when the exact string matters, such as a version 1.10 or a country code NO.',
      'This page expects a single YAML document. Multi-document files separated by --- should be split and converted one document at a time. An empty document produces empty output. A top-level list becomes a JSON array. Nested maps and lists keep their structure.',
      'Common errors include mixed tabs and spaces, a colon inside an unquoted string, and a copied manifest that lost indentation in chat. If the parser reports invalid YAML, reduce the document to the first mapping, fix indentation, then add the rest. After a successful conversion, format the JSON if you want a different indent, or minify it for transport.',
      'Troubleshooting: validate indentation, quote ambiguous scalars, split multi-document files, and compare the JSON with the original keys. Use the YAML formatter when you want to stay in YAML. Use JSON to YAML when a colleague needs the reverse direction. Use the Docker run converter when the source is a shell command rather than an existing Compose file.',
      'A practical review after conversion is to check types, not only keys. If a replica count became a string, the original YAML probably quoted it. If a boolean flipped, an unquoted yes or no was interpreted by YAML rules. Keep the YAML source in version control and treat the JSON as a derived artifact for validators and scripts. When a Helm values file uses anchors to repeat a resource block, confirm the expanded JSON contains the full repeated object, because JSON has no alias syntax to preserve.',
      'If you only needed readable YAML, format it instead of converting. Conversion is the right step when the next consumer is a JSON parser, a JSON schema, or a language that does not ship a YAML library. After the JSON looks right, you can minify it for a fixture or generate types from a representative object.',
    ],
    howToHeading: 'How to convert YAML to JSON',
    howToSteps: [
      'Paste a single YAML document into the input panel, including nested maps and lists.',
      'Wait for the parser to produce JSON. If the YAML is invalid, fix indentation or quoting and try again.',
      'Copy the JSON into your script, API client, or validator. Use the JSON formatter if you want a different indent.',
    ],
    faqs: [
      {
        question: 'Does YAML to JSON conversion keep comments?',
        answer: 'No. JSON cannot represent comments, so they are omitted from the output.',
      },
      {
        question: 'What happens to YAML anchors and aliases?',
        answer: 'They are resolved into concrete values. The JSON output repeats the expanded data instead of keeping the alias syntax.',
      },
      {
        question: 'Can I convert a multi-document YAML file?',
        answer: 'This converter is intended for a single YAML document. Split multi-document files and convert each document separately.',
      },
      {
        question: 'Why did my YAML fail to parse?',
        answer: 'Tabs used as indentation, missing spaces after colons, and inconsistent list markers are common causes. YAML requires spaces for indentation.',
      },
      {
        question: 'Why did a string become a boolean after conversion?',
        answer: 'YAML can treat unquoted values such as yes, no, on, and off as booleans. Quote ambiguous strings if the exact text matters.',
      },
      {
        question: 'Is the converted JSON pretty-printed?',
        answer: 'Yes. The converter emits indented JSON so you can inspect it immediately. Minify later if you need a compact payload.',
      },
    ],
    relatedPaths: ['/json-to-yaml-converter', '/yaml-prettify', '/json-prettify', '/docker-run-to-docker-compose-converter', '/json-minify'],
  },

  '/docker-run-to-docker-compose-converter': {
    seoTitle: 'Docker Run to Compose Converter — Turn docker run into Compose YAML',
    metaDescription: 'Convert a docker run command into a docker-compose.yml file. Translate ports, volumes, env vars, and restart flags into Compose YAML.',
    whatIsHeading: 'What is a Docker run to Compose converter?',
    whatIs: [
      'A Docker run to Compose converter rewrites a docker run command as a Compose service. Long run commands collect ports, volumes, environment variables, networks, and restart policies on one line. Compose expresses the same settings as YAML, which is easier to review, commit, and reuse across a team. The usual output file is compose.yaml or docker-compose.yml.',
      'This converter runs in the browser with composerize. Paste a command, review the generated YAML, and download docker-compose.yml if you want a file. Local conversion is useful when the command contains internal image names, bind-mount paths, or environment values. The page does not talk to a Docker daemon and does not start containers.',
      'Flag mapping is the core skill. -p 8080:80 becomes a ports entry. -v /host/data:/data becomes a volumes entry, including optional :ro. -e POSTGRES_PASSWORD=secret becomes an environment entry. --name web becomes the service or container name. --restart always becomes restart: always. --network backend becomes a networks entry. Image name and trailing command arguments map to image and command. After conversion, pin image tags, move secrets out of the committed file, and add health checks if the stack needs them.',
      'A realistic example: docker run -d --name api -p 3000:3000 -v $(pwd)/data:/data -e NODE_ENV=production --restart unless-stopped myorg/api:1.4.2 becomes a service with those ports, volumes, environment, and restart policy. Review bind mounts carefully: Compose paths are relative to the Compose file, while a shell command may have expanded $(pwd) already. Quote values that contain spaces.',
      'Not every docker run flag has a Compose equivalent. The page lists flags that were not implemented or not translatable, and it reports conversion errors. --rm is a run-time cleanup flag and does not belong in a long-lived Compose service. Host networking, privileged mode, and unusual log options need a manual review. If the command depends on --env-file, add env_file to the service after conversion.',
      'Common errors include a missing image name, unmatched quotes, a continued line that lost its backslash, and a volume path that Windows wrote with different separators. If conversion fails, simplify the command to image plus one flag, then add flags back. Always read the YAML before docker compose up.',
      'Troubleshooting: confirm the command starts with docker run, keep quotes intact, map leftover flags by hand, and format the YAML if indentation looks off. Convert YAML to JSON if a validator needs JSON. Use the cron generator when the next task is scheduling a container job. Commit the reviewed Compose file rather than the one-off run command.',
      'After the first conversion, add the details a one-line run command often omitted. Pin the image tag, declare a named volume if the bind mount was only a local experiment, and set a restart policy that matches production rather than a temporary --rm session. If two containers must share a network, declare that network in Compose instead of relying on the default bridge created by an earlier docker run. Review published ports so a host port that was free on a laptop is not assumed free on a server.',
      'Keep the original docker run command in the pull request description until the Compose file has been started once. That makes it easy to compare flags if a warning listed an unmapped option. Then delete secrets from both the command history and the YAML.',
    ],
    howToHeading: 'How to convert docker run to Compose',
    howToSteps: [
      'Paste the full docker run command, including the image name and flags such as -p, -v, -e, and --restart.',
      'Review the generated Compose YAML and any warnings about flags that could not be mapped.',
      'Save the file as compose.yaml or docker-compose.yml, move secrets out of git, and start the stack with Docker Compose.',
    ],
    faqs: [
      {
        question: 'Does the converter support every docker run flag?',
        answer: 'It supports the common flags used in everyday commands, including ports, volumes, environment, name, restart, and network. Rare flags may need a manual edit.',
      },
      {
        question: 'How do -p, -v, -e, and --restart map to Compose?',
        answer: '-p becomes ports, -v becomes volumes, -e becomes environment, and --restart becomes the restart policy on the service.',
      },
      {
        question: 'Can I convert a command that uses environment files?',
        answer: 'Inline -e variables usually map cleanly. If the command depends on a local env file, add env_file to the Compose service after conversion.',
      },
      {
        question: 'Should I commit the generated Compose file?',
        answer: 'Yes, after you review it. Pin image tags, remove secrets, and keep credentials in environment variables or a secret store.',
      },
      {
        question: 'Is Docker Compose the same as docker compose?',
        answer: 'Modern Docker includes the Compose plugin as docker compose. Older installs used the standalone docker-compose binary. The YAML format is the same idea.',
      },
      {
        question: 'Does this page start the container?',
        answer: 'No. It only rewrites the command as YAML. You still run Docker Compose in your own environment.',
      },
    ],
    relatedPaths: ['/yaml-prettify', '/yaml-to-json-converter', '/crontab-generator', '/random-port-generator', '/chmod-calculator'],
  },

  '/sql-prettify': {
    seoTitle: 'SQL prettify and format — Free Online Development Tool',
    metaDescription: 'Format and prettify your SQL queries online (it supports various SQL dialects). Use the SQL prettify and format on DevToolsAI with no install, no account, and client-side processing.',
    whatIsHeading: 'What is a SQL formatter?',
    whatIs: [
      'A SQL formatter rewrites a query with consistent indentation, line breaks, and keyword case so humans can read it. ORMs, logs, and copied snippets often emit SQL as one dense line. That is fine for a driver and painful during review. Pretty-printed SQL makes joins, filters, and nested subqueries visible before you paste the statement into a migration, a ticket, or a pull request.',
      'This formatter runs in the browser with sql-formatter. You choose a dialect, keyword case, and indent style, then paste the query. Formatting stays local, which matters when the SQL contains table names, customer filters, or internal schema details. The page does not execute the query and does not connect to a database.',
      'Dialect choice matters because quoting and keywords differ. The page supports standard SQL plus BigQuery, DB2, Hive, MariaDB, MySQL, N1QL, PL/SQL, PostgreSQL, Redshift, Spark, SQLite, and Transact-SQL. A MySQL backtick identifier can confuse a PostgreSQL formatter. A T-SQL batch with GO is not the same as a PostgreSQL function body. Pick the dialect that matches the engine that will run the statement.',
      'A realistic example: select u.id,u.email,o.total from users u join orders o on o.user_id=u.id where o.created_at>=\'2026-01-01\' and o.status in (\'paid\',\'refunded\') order by o.created_at desc; becomes a readable query with SELECT, FROM, JOIN, WHERE, and ORDER BY on separate lines. Keyword case can be upper, lower, or preserved. Indent style can be standard, tabular left, or tabular right. Tabular styles align columns for wide SELECT lists.',
      'Formatting does not validate semantics. A pretty query can still reference a missing table or compare incompatible types. The formatter also does not bind parameters. Keep placeholders such as $1 or ? intact, and do not paste production secrets into a shared screenshot. Comments are usually preserved, but dialect-specific comment syntax still needs the matching dialect.',
      'Common errors include the wrong dialect, a truncated query missing a closing parenthesis, smart quotes copied from a document, and a statement that mixes two dialects. If the output looks wrong, switch dialect first, then simplify the query to one SELECT. Extremely large scripts may be easier to format one statement at a time.',
      'Troubleshooting: confirm the dialect, check quotes and parentheses, format a smaller statement, then expand. After formatting, diff the pretty query against the previous version with the text diff tool. If the SQL was stored as JSON, format the JSON first. Use regex only to extract a statement from a log, not to parse SQL.',
      'Use the formatter as a review step before a migration lands. Pretty SQL makes a missing JOIN condition or a forgotten tenant filter easier to see. Keep parameter placeholders unchanged so the application still binds values. If a generated query includes dialect-specific hints or index clauses, choose that dialect before you format, then read the output against the engine documentation. A formatter cannot tell you whether the query is safe to run against production data.',
      'When a log line wraps SQL in extra text, extract the statement first, then format it. Mixing log prefixes into the input produces misleading line breaks. After the query is readable, copy it into a client that uses a read-only role if you only need to inspect a plan.',
    ],
    howToHeading: 'How to format SQL',
    howToSteps: [
      'Choose the SQL dialect, keyword case, and indent style that match your database and review habits.',
      'Paste the query into the input. The formatted SQL appears in the output panel.',
      'Copy the pretty-printed statement into your editor, migration, or review. Format one statement at a time if a script is large.',
    ],
    faqs: [
      {
        question: 'Does formatting SQL change query results?',
        answer: 'No. Formatting changes whitespace, line breaks, and optional keyword case. Tables, columns, and predicates stay the same.',
      },
      {
        question: 'Why should I pick a SQL dialect?',
        answer: 'Engines differ in quoting, keywords, and procedural syntax. The matching dialect produces more accurate formatting.',
      },
      {
        question: 'Can this tool run my query?',
        answer: 'No. It only formats text. Execute the statement in your database client after review.',
      },
      {
        question: 'Will the formatter fix invalid SQL?',
        answer: 'No. It may still rewrite a broken statement, but it does not repair missing parentheses or unknown columns. Review the output.',
      },
      {
        question: 'What do the indent styles change?',
        answer: 'Standard indent follows clause structure. Tabular left and tabular right align selected columns for wide SELECT lists.',
      },
      {
        question: 'Should I format SQL that contains secrets?',
        answer: 'The formatter runs locally, but you should still avoid screenshots or tickets that expose credentials or personal data.',
      },
    ],
    relatedPaths: ['/json-prettify', '/text-diff', '/regex-tester', '/json-to-csv', '/yaml-to-json-converter'],
  },
};
