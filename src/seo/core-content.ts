import type { ToolSeoContent } from './types';
import { aiToolSeo } from './ai-tools-content';
import { topToolSeo } from './top-tools-content';

const baseCoreToolSeo: Record<string, ToolSeoContent> = {
  '/json-prettify': {
    seoTitle: 'JSON Formatter & Viewer — Pretty Print, Validate, and Inspect JSON',
    metaDescription: 'Format, validate, and inspect JSON online. Pretty-print minified payloads, catch syntax errors, and copy readable JSON without installing an editor plugin.',
    whatIsHeading: 'What is a JSON formatter and viewer?',
    whatIs: [
      'A JSON formatter turns compact or messy JSON into a readable, indented document. APIs, logs, browser storage, and configuration files often emit JSON as a single line. That is efficient for machines and painful for people. This JSON viewer pretty-prints objects and arrays, highlights structure, and helps you confirm that a payload is valid before you paste it into code, a ticket, or a test fixture.',
      'JSON looks simple until a trailing comma, a missing quote, or a truncated response breaks a parser. A dedicated formatter is faster than opening an IDE just to inspect one response. You can paste a webhook body, a package manifest, or a nested feature-flag document and immediately see keys, nesting, and value types. If the document is invalid, you get a clear failure instead of a silent guess.',
      'Developers use a JSON prettifier when they debug REST or GraphQL responses, review CI artifacts, compare environment configs, or prepare examples for documentation. The same page is useful for students learning objects versus arrays, and for support engineers who need to read a customer payload without installing extra software. Because the formatter runs in the browser, you can inspect data on a locked-down laptop or a borrowed machine.',
      'Readable JSON also reduces mistakes. When indentation is consistent, it is easier to spot a null where a string was expected, an array that should have been an object, or a duplicated key that a downstream service will ignore. After you format the document, you can copy it into a diff tool, a YAML converter, or a CSV export if the data is tabular.',
    ],
    howToHeading: 'How to format JSON in three steps',
    howToSteps: [
      'Paste the raw JSON into the input panel. Minified API responses, copied log lines, and pretty-printed documents are all acceptable starting points.',
      'Let the viewer parse the document. If the JSON is valid, the formatted tree or indented text appears immediately. If it is invalid, fix the reported syntax issue and paste again.',
      'Copy the pretty-printed JSON, or continue with a related converter if you need YAML, CSV, or a minified payload for production.',
    ],
    faqs: [
      {
        question: 'What is the difference between JSON formatting and JSON validation?',
        answer: 'Formatting changes whitespace and indentation so humans can read the document. Validation checks that the text follows the JSON grammar. A good formatter does both: it refuses invalid input and pretty-prints valid input.',
      },
      {
        question: 'Can this JSON viewer handle large payloads?',
        answer: 'Yes, within the limits of your browser memory. Extremely large documents may feel slower because the entire payload is parsed locally. For huge dumps, format a representative slice first.',
      },
      {
        question: 'Does pretty-printing change the data?',
        answer: 'No. Indentation and line breaks are insignificant in JSON. Keys, values, arrays, and objects stay the same. Only the presentation changes.',
      },
      {
        question: 'Why does my JSON fail even though it looks correct?',
        answer: 'Common causes include trailing commas, single quotes, unescaped newlines, comments, and smart quotes copied from chat apps. JSON requires double-quoted keys and strings.',
      },
      {
        question: 'Should I minify JSON after I finish reading it?',
        answer: 'Minify when you need a compact payload for transport or storage. Keep the pretty-printed version for reviews, docs, and debugging.',
      },
    ],
    relatedPaths: ['/json-minify', '/json-to-yaml-converter', '/json-to-csv', '/json-diff'],
  },

  '/json-minify': {
    seoTitle: 'JSON Minify — Compress JSON by Removing Whitespace',
    metaDescription: 'Minify JSON online by removing unnecessary whitespace. Compress payloads for APIs, configs, and fixtures while keeping the data identical.',
    whatIsHeading: 'What does it mean to minify JSON?',
    whatIs: [
      'JSON minify removes spaces, tabs, and line breaks that are not inside strings. The resulting document is smaller and still valid JSON. Minification is useful when you embed JSON in a URL, store it in a compact fixture, or paste a payload into a system that charges by size. It is the reverse of pretty-printing: the data stays the same, and only insignificant whitespace disappears.',
      'People often minify JSON after they finish editing a pretty-printed file. Configuration snippets, mock responses, and translation catalogs are easier to write with indentation, then cheaper to ship as a single line. A dedicated minifier is safer than deleting whitespace by hand, because string values can contain spaces that must be preserved.',
      'This tool is useful for frontend developers bundling static JSON, backend engineers preparing request bodies, and technical writers who need a compact example. If the input is invalid, the minifier cannot guess the intended structure, so it reports an error instead of producing broken output.',
      'After minifying, you can copy the compact JSON into an HTTP client, a test, or a deployment variable. If you later need to read the payload again, send it through the JSON formatter. If another team prefers YAML or CSV, convert the same data with the related tools below.',
    ],
    howToHeading: 'How to minify JSON',
    howToSteps: [
      'Paste pretty-printed or mixed JSON into the input area.',
      'Confirm that the document parses. The minified output removes insignificant whitespace and keeps string contents intact.',
      'Copy the compact JSON into your request, config, or fixture. Re-open the formatter later if you need to inspect it again.',
    ],
    faqs: [
      {
        question: 'Does minifying JSON change key order or values?',
        answer: 'No. A minifier only removes whitespace outside of strings. Object keys, array order, numbers, booleans, and null values remain unchanged.',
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
    ],
    relatedPaths: ['/json-prettify', '/json-to-yaml-converter', '/json-to-csv', '/json-diff'],
  },

  '/json-to-yaml-converter': {
    seoTitle: 'JSON to YAML Converter — Transform JSON into Readable YAML',
    metaDescription: 'Convert JSON to YAML online. Turn API payloads and configs into clean YAML for Kubernetes, CI pipelines, and documentation.',
    whatIsHeading: 'What is a JSON to YAML converter?',
    whatIs: [
      'A JSON to YAML converter rewrites a JSON document as YAML. Both formats describe the same kinds of data: objects, arrays, strings, numbers, booleans, and null. YAML is often easier to read because it uses indentation instead of braces and quotes. Teams convert JSON to YAML when they move an API example into a Kubernetes manifest, a GitHub Actions workflow, an Ansible playbook, or a Helm values file.',
      'JSON is the default language of HTTP APIs. YAML is the default language of many infrastructure tools. Copying JSON into a YAML file by hand is slow and error-prone, especially with nested arrays. An automatic converter preserves structure, so you can focus on the meaning of the config rather than punctuation.',
      'This converter is useful when you export a service response and need to drop it into documentation, when you prototype a CI job from an existing JSON config, or when you compare two ecosystems that serialize the same model differently. If the JSON is invalid, conversion stops so you do not generate misleading YAML.',
      'YAML has its own pitfalls, including indentation sensitivity and implicit typing. After conversion, review booleans, numbers, and multiline strings before you commit the file. If a colleague sends YAML back, use the YAML to JSON converter to return to a format your application already parses.',
    ],
    howToHeading: 'How to convert JSON to YAML',
    howToSteps: [
      'Paste valid JSON into the converter. Objects, arrays, and nested documents are supported.',
      'Review the generated YAML. Check indentation, lists, and any values that YAML might interpret as booleans or numbers.',
      'Copy the YAML into your manifest, workflow, or notes. Convert back to JSON later if another tool requires strict JSON.',
    ],
    faqs: [
      {
        question: 'Is YAML a superset of JSON?',
        answer: 'Most JSON documents are valid YAML, but the two formats are not identical in practice. Conversion rewrites JSON into conventional YAML so humans can edit it more easily.',
      },
      {
        question: 'Will comments from YAML survive a round trip through JSON?',
        answer: 'No. JSON has no comments. If you convert YAML to JSON and back, comments and some style choices are lost.',
      },
      {
        question: 'Can I convert a JSON array to YAML?',
        answer: 'Yes. A top-level array becomes a YAML list. Nested arrays and objects are preserved.',
      },
      {
        question: 'Why did a string become a boolean after conversion?',
        answer: 'YAML can treat unquoted values such as yes, no, on, and off as booleans. Quote ambiguous strings if the exact text matters.',
      },
    ],
    relatedPaths: ['/yaml-to-json-converter', '/yaml-prettify', '/json-prettify', '/json-to-toml'],
  },

  '/yaml-to-json-converter': {
    seoTitle: 'YAML to JSON Converter — Parse YAML and Export JSON',
    metaDescription: 'Convert YAML to JSON online. Parse Kubernetes, CI, and app configs into JSON for APIs, scripts, and validators.',
    whatIsHeading: 'What is a YAML to JSON converter?',
    whatIs: [
      'A YAML to JSON converter parses a YAML document and emits equivalent JSON. This is useful when a tool, API, or script only accepts JSON, while your source of truth is a YAML config. Kubernetes manifests, Docker Compose files, OpenAPI documents, and CI pipelines are commonly stored as YAML and later consumed by JSON-based validators or dashboards.',
      'YAML is pleasant to edit and easy to get slightly wrong. Indentation errors, tabs, and inconsistent lists can break a parser. Converting to JSON gives you a stricter representation that many languages parse with a standard library. If conversion fails, you know the YAML needs repair before it reaches production.',
      'Developers use this tool when they debug a Helm values file, feed a config into a JSON schema checker, or paste a workflow into a system that displays JSON. It is also handy for teaching: students can see how the same data looks in both syntaxes.',
      'Remember that YAML features such as anchors, aliases, and comments do not exist in JSON. Anchors are expanded into repeated values, and comments disappear. After conversion, format the JSON if you want to inspect it, or minify it if you need a compact payload.',
    ],
    howToHeading: 'How to convert YAML to JSON',
    howToSteps: [
      'Paste the YAML document into the input panel, including nested maps and lists.',
      'Wait for the parser to produce JSON. If the YAML is invalid, fix indentation or quoting and try again.',
      'Copy the JSON into your script, API client, or validator. Use the JSON formatter if you want a more readable view.',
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
    ],
    relatedPaths: ['/json-to-yaml-converter', '/yaml-prettify', '/json-prettify', '/toml-to-json'],
  },

  '/json-to-csv': {
    seoTitle: 'JSON to CSV Converter — Export JSON Arrays to Spreadsheet CSV',
    metaDescription: 'Convert JSON to CSV online with automatic header detection. Turn arrays of objects into spreadsheet-ready CSV for Excel, Sheets, and data cleanup.',
    whatIsHeading: 'What is a JSON to CSV converter?',
    whatIs: [
      'A JSON to CSV converter flattens structured JSON into comma-separated rows that spreadsheet tools can open. JSON is ideal for nested application data. CSV is ideal for Excel, Google Sheets, data imports, and quick audits. When an API returns an array of objects, converting to CSV lets you sort, filter, and share the same records with people who do not read JSON.',
      'The converter inspects object keys and uses them as column headers. Each object becomes a row. This works best when the array contains records with a similar shape, such as users, invoices, log events, or product exports. Nested objects may be serialized into a cell, so flatten deeply nested payloads first if you need one field per column.',
      'Analysts, support teams, and developers use JSON to CSV when they export search results, prepare a one-off report, or check whether an API omitted a field. It is faster than writing a throwaway script for a single inspection, and it keeps the original JSON available if you need to convert again with a different workflow.',
      'CSV has quoting rules for commas, quotes, and line breaks inside values. A proper converter handles those cases so the file opens cleanly in a spreadsheet. After export, you can still return to JSON tools if you need to validate the source payload or convert it to YAML for a config review.',
    ],
    howToHeading: 'How to convert JSON to CSV',
    howToSteps: [
      'Paste a JSON array of objects, or an object that contains tabular records.',
      'Review the generated CSV headers and rows. Confirm that nested values appear in the columns you expect.',
      'Copy or download the CSV and open it in Excel, Google Sheets, or a data pipeline.',
    ],
    faqs: [
      {
        question: 'What JSON shape works best for CSV conversion?',
        answer: 'An array of objects with consistent keys works best. Each key becomes a column, and each object becomes a row.',
      },
      {
        question: 'How are nested objects handled?',
        answer: 'Nested values are typically serialized into a single cell. Flatten the JSON first if you need each nested field as its own column.',
      },
      {
        question: 'Will commas inside values break the CSV?',
        answer: 'A correct converter quotes fields that contain commas, quotes, or line breaks so spreadsheet apps can parse them.',
      },
      {
        question: 'Can I convert CSV back to JSON with this tool?',
        answer: 'This page focuses on JSON to CSV. Use a dedicated CSV workflow or script if you need the reverse conversion.',
      },
    ],
    relatedPaths: ['/json-prettify', '/json-to-yaml-converter', '/list-converter', '/json-diff'],
  },

  '/yaml-prettify': {
    seoTitle: 'YAML Formatter — Prettify and Validate YAML Online',
    metaDescription: 'Format and prettify YAML online. Clean indentation, inspect Kubernetes and CI configs, and catch YAML syntax errors before deploy.',
    whatIsHeading: 'What is a YAML formatter?',
    whatIs: [
      'A YAML formatter, also called a YAML prettifier, rewrites a YAML document with consistent indentation and structure. YAML is whitespace-sensitive, so a file that “looks almost right” can still fail in CI. Formatting makes lists, maps, and nested blocks easier to scan and helps you spot a key that landed at the wrong level.',
      'Teams paste YAML into a formatter when a Kubernetes apply fails, a GitHub Actions workflow will not start, or a copied snippet lost its indentation in chat. The formatter parses the document first. If the YAML is invalid, you get a chance to fix it before a cluster or pipeline rejects it.',
      'Pretty YAML is also easier to review in pull requests. Consistent indentation reduces noisy diffs caused by mixed spacing. After you format a file, you can convert it to JSON if a validator or script needs a stricter syntax, or convert JSON back to YAML when you start from an API example.',
      'Formatting does not replace schema validation. A document can be valid YAML and still be an invalid Kubernetes resource. Use the formatter to clean syntax and readability, then apply the schema or linter that belongs to your platform.',
    ],
    howToHeading: 'How to prettify YAML',
    howToSteps: [
      'Paste the YAML config, manifest, or snippet into the input area.',
      'Let the formatter parse and rewrite the document with consistent indentation.',
      'Copy the cleaned YAML back into your repository, then run the platform-specific validator or deploy step.',
    ],
    faqs: [
      {
        question: 'Does a YAML formatter validate Kubernetes schemas?',
        answer: 'No. It checks YAML syntax and improves readability. Use kubeconform, kubeval, or your platform linter for schema checks.',
      },
      {
        question: 'Why is YAML so sensitive to spaces?',
        answer: 'YAML uses indentation to express nesting. A key that is indented incorrectly becomes a child of the wrong parent, or the file fails to parse.',
      },
      {
        question: 'Can I format YAML that contains comments?',
        answer: 'Comments are part of many YAML files. After formatting, review the output to confirm comments remain where you expect them.',
      },
      {
        question: 'Should I convert YAML to JSON before formatting?',
        answer: 'Only if your next tool requires JSON. For editing manifests and workflows, keep the document in YAML and format it directly.',
      },
    ],
    relatedPaths: ['/yaml-to-json-converter', '/json-to-yaml-converter', '/json-prettify', '/docker-run-to-docker-compose-converter'],
  },

  '/jwt-parser': {
    seoTitle: 'JWT Parser & Decoder — Inspect JSON Web Token Header and Payload',
    metaDescription: 'Decode a JWT online and inspect the header, payload, and claims such as exp, iat, iss, and aud. Parse JSON Web Tokens locally in your browser.',
    whatIsHeading: 'What is a JWT parser?',
    whatIs: [
      'A JWT parser splits a JSON Web Token into its three Base64URL parts and decodes the header and payload into readable JSON. A JWT usually looks like `xxxxx.yyyyy.zzzzz`: header, payload, and signature. The header describes the algorithm. The payload carries claims such as subject, issuer, audience, issued-at, and expiration. The signature protects integrity, but decoding the first two parts does not require the secret.',
      'Developers decode JWTs when login fails, an API returns 401, or a token expires sooner than expected. Seeing the raw claims is faster than guessing. You can confirm whether `exp` is in seconds, whether `aud` matches your API, and whether a custom role claim is present. This parser is a diagnostic tool, not a substitute for signature verification on the server.',
      'Never treat a decoded payload as trusted just because it is readable. Anyone can craft an unsigned or wrongly signed token. Production systems must verify the signature, algorithm, issuer, audience, and expiration with a trusted library. Use this page to inspect tokens during development, support, and incident response.',
      'JWTs often appear in Authorization headers, cookies, and OAuth callbacks. After you decode one, you may want to convert timestamps with the date-time converter, or Base64-decode a related value. Keep secrets and production tokens out of shared screenshots, and rotate credentials if a token was exposed.',
    ],
    howToHeading: 'How to decode a JWT',
    howToSteps: [
      'Paste the full JWT, including both dots, into the parser. Do not include the `Bearer ` prefix unless the tool strips it for you.',
      'Read the decoded header and payload. Check `alg`, `typ`, `exp`, `iat`, `iss`, `sub`, and any custom claims.',
      'Convert Unix timestamps if needed, then verify the signature in your application with the correct secret or public key. Do not trust claims from decode alone.',
    ],
    faqs: [
      {
        question: 'Does decoding a JWT verify the signature?',
        answer: 'No. Decoding only reveals the header and payload. Signature verification requires the secret or public key and must happen on a trusted server.',
      },
      {
        question: 'Is it safe to paste a production JWT into an online parser?',
        answer: 'Treat tokens as credentials. Prefer a local or trusted environment, and never paste live tokens into a page you do not control. Rotate the token if it was exposed.',
      },
      {
        question: 'Why does my token have three parts?',
        answer: 'Standard JWTs contain a header, payload, and signature separated by dots. If a part is missing, the value may be truncated or may not be a JWT.',
      },
      {
        question: 'What does the exp claim mean?',
        answer: '`exp` is the expiration time, usually as a Unix timestamp in seconds. After that moment, a correctly implemented verifier rejects the token.',
      },
      {
        question: 'Can this tool create or sign JWTs?',
        answer: 'This page is a parser and decoder. Signing belongs in your identity provider or backend using a vetted JWT library.',
      },
    ],
    relatedPaths: ['/base64-string-converter', '/date-converter', '/encryption', '/token-generator'],
  },

  '/base64-string-converter': {
    seoTitle: 'Base64 Encode and Decode — Convert Strings Online',
    metaDescription: 'Encode or decode Base64 strings online. Convert text to Base64 and back for APIs, data URLs, basic auth, and debugging.',
    whatIsHeading: 'What is Base64 encoding?',
    whatIs: [
      'Base64 encoding represents binary or text data using a safe alphabet of letters, digits, plus, and slash, with optional padding. It is not encryption. Anyone can decode a Base64 string. Developers use Base64 when a protocol expects text, when they embed small assets in HTML or CSS, or when they inspect values copied from headers, JWTs, and configuration files.',
      'A Base64 string encoder and decoder is one of the most common developer utilities because the format appears everywhere: HTTP Basic authentication, email attachments, data URLs, Kubernetes secrets, and browser storage dumps. When a value looks like random characters ending with `=`, decoding it often reveals JSON, a username and password pair, or plain text.',
      'This tool converts in both directions. Encode a string when an API or fixture needs Base64. Decode a string when you need to read what a system stored. If the input is not valid Base64, the decoder reports an error instead of returning garbage. For files and images, use the Base64 file converter.',
      'Remember that Base64 increases size by about one third. It is a transport encoding, not a compression scheme and not a security control. If you need confidentiality, use real encryption. If you need a URL-safe variant, check whether your consumer expects Base64URL, which replaces `+` and `/`.',
    ],
    howToHeading: 'How to encode or decode Base64',
    howToSteps: [
      'Choose encode or decode, then paste the text or Base64 string into the input.',
      'Read the converted output. If decoding fails, check for missing padding, URL-safe characters, or truncated copies.',
      'Copy the result into your header, fixture, or debugger. Use the file converter if the source is an image or binary file.',
    ],
    faqs: [
      {
        question: 'Is Base64 a form of encryption?',
        answer: 'No. Base64 is reversible encoding. It hides nothing from someone who can read the string.',
      },
      {
        question: 'Why does my Base64 string end with equals signs?',
        answer: 'Padding uses `=` so the encoded length is a multiple of four. Some systems omit padding, especially in Base64URL.',
      },
      {
        question: 'What is the difference between Base64 and Base64URL?',
        answer: 'Base64URL replaces `+` with `-` and `/` with `_` so the value is safer in URLs and filenames. JWTs use Base64URL.',
      },
      {
        question: 'Can I decode Kubernetes secrets with this tool?',
        answer: 'Kubernetes stores secret values as Base64. Decoding reveals the original text, so handle the output as sensitive data.',
      },
    ],
    relatedPaths: ['/base64-file-converter', '/url-encoder', '/jwt-parser', '/basic-auth-generator'],
  },

  '/base64-file-converter': {
    seoTitle: 'Base64 File Converter — Encode Files and Images to Base64',
    metaDescription: 'Convert files and images to Base64 or decode Base64 back to a file. Useful for data URLs, fixtures, and embedding small assets.',
    whatIsHeading: 'What is a Base64 file converter?',
    whatIs: [
      'A Base64 file converter turns a file into a Base64 string, or turns a Base64 string back into a downloadable file. This is useful when you need a data URL for a small image, a fixture for a test, or a text-safe representation of a binary asset. Unlike the string converter, this tool works with uploaded files and can reconstruct the original bytes.',
      'Frontend developers encode icons or sample images when they prototype without a CDN. QA engineers decode a Base64 blob from an API response to confirm the file type. Support teams sometimes receive a Base64 payload in a ticket and need to open it as a PDF or image. A browser-based converter avoids installing a local utility for these one-off tasks.',
      'Large files produce large Base64 strings, so this workflow is best for modest assets. Embedding huge files in HTML or JSON increases payload size and memory use. For production media, a normal file URL is usually better. Use Base64 when the surrounding system requires text.',
      'After you encode a file, you can wrap the result in a data URL such as `data:image/png;base64,...`. After you decode, open the file and confirm it matches the original. If you only need to convert text, the Base64 string converter is simpler.',
    ],
    howToHeading: 'How to convert a file to Base64',
    howToSteps: [
      'Upload the file or paste a Base64 string, depending on the direction you need.',
      'Wait for the conversion to finish, then review the Base64 output or the reconstructed file details.',
      'Copy the Base64 text or download the decoded file. Keep sensitive documents off shared machines.',
    ],
    faqs: [
      {
        question: 'Can I convert an image to a data URL?',
        answer: 'Yes. Encode the image, then prefix the result with the correct MIME type, for example `data:image/png;base64,`.',
      },
      {
        question: 'Is there a file size limit?',
        answer: 'The practical limit is your browser memory. Very large files create very large Base64 strings and may freeze the tab.',
      },
      {
        question: 'Does Base64 preserve the original file bytes?',
        answer: 'Yes, when encoding and decoding are done correctly. The decoded download should match the original file.',
      },
      {
        question: 'Should I store production files as Base64 in a database?',
        answer: 'Usually no. Object storage or a file path is more efficient. Base64 is best for transport, fixtures, and small embeds.',
      },
    ],
    relatedPaths: ['/base64-string-converter', '/url-encoder', '/svg-placeholder-generator', '/mime-types'],
  },

  '/url-encoder': {
    seoTitle: 'URL Encoder and Decoder — Percent-Encode Query Strings',
    metaDescription: 'Encode or decode URL-formatted strings online. Percent-encode query parameters, paths, and form values safely.',
    whatIsHeading: 'What is URL encoding?',
    whatIs: [
      'URL encoding, also called percent-encoding, replaces unsafe characters with a percent sign and two hex digits. Spaces become `%20`, and reserved characters such as `&`, `=`, and `?` are escaped when they belong to a value rather than to URL syntax. Without encoding, a query parameter that contains an ampersand can split into two parameters and break an API call.',
      'Developers encode URLs when they build search links, OAuth redirect URIs, webhook callbacks, and signed requests. They decode URLs when a log line or browser address bar shows `%3A%2F%2F` instead of `://`. A dedicated encoder is more reliable than manual replacement because it handles Unicode and reserved characters consistently.',
      'This tool converts in both directions. Paste plain text to encode it for a query string, or paste an encoded value to read the original. It is useful for debugging why a redirect failed, why a plus sign became a space, or why a non-English path arrived garbled.',
      'URL encoding is not the same as Base64. Encoding makes a string safe inside a URL. Base64 makes binary data safe as text. If you are building a full URL, encode each component rather than the entire address, otherwise you may escape the `://` and `/` characters that the URL needs.',
    ],
    howToHeading: 'How to encode or decode a URL string',
    howToSteps: [
      'Paste the raw value or the percent-encoded string into the tool.',
      'Choose encode or decode and review the output. Confirm that only the intended component was transformed.',
      'Copy the result into your link, request, or log analysis. Use the URL parser if you need to inspect protocol, host, and query parameters.',
    ],
    faqs: [
      {
        question: 'Should I encode an entire URL or only the query values?',
        answer: 'Encode individual components, especially query values. Encoding the whole URL can escape characters that must remain literal, such as `://`.',
      },
      {
        question: 'What is the difference between %20 and + for spaces?',
        answer: '`%20` is standard percent-encoding. `+` often means space in `application/x-www-form-urlencoded` bodies. Decode according to the context.',
      },
      {
        question: 'Does URL encoding handle Unicode?',
        answer: 'Yes. Non-ASCII characters are encoded as UTF-8 bytes, then percent-encoded.',
      },
      {
        question: 'Why did my decoded string still contain percent signs?',
        answer: 'The value may have been encoded twice. Decode again if the result still looks percent-encoded.',
      },
    ],
    relatedPaths: ['/url-parser', '/base64-string-converter', '/html-entities', '/slugify-string'],
  },

  '/url-parser': {
    seoTitle: 'URL Parser — Split Protocol, Host, Path, Query, and Hash',
    metaDescription: 'Parse a URL into protocol, origin, host, port, path, query parameters, username, and hash. Debug redirects and API endpoints quickly.',
    whatIsHeading: 'What is a URL parser?',
    whatIs: [
      'A URL parser breaks a web address into its parts: protocol, username, password, host, port, path, query string, and hash. URLs look simple until a missing slash, an unexpected port, or an encoded query value causes a redirect bug. Parsing the address makes those pieces visible so you can compare the URL you intended with the URL the browser actually requested.',
      'Developers use a URL parser when they debug OAuth callbacks, CORS origins, reverse-proxy paths, and tracking parameters. Seeing `origin` separately from `pathname` helps you confirm whether two addresses share a scheme, host, and port. Query parameters are easier to audit when they are listed as keys and values instead of a single encoded string.',
      'This tool is useful for support engineers who receive a broken link, and for students learning how URLs are structured. Paste a sample address, inspect each field, and copy the part you need. If a parameter is percent-encoded, decode it with the URL encoder after you isolate the value.',
      'A parser does not fetch the URL or check whether the server is online. It only interprets the string. That makes it safe for inspecting internal addresses locally, as long as you do not paste credentials into an untrusted environment. After parsing, you can rebuild a cleaned URL or document the expected callback for your identity provider.',
    ],
    howToHeading: 'How to parse a URL',
    howToSteps: [
      'Paste the full URL, including the scheme such as `https://`.',
      'Review the extracted protocol, host, port, path, query parameters, and hash.',
      'Copy the field you need, or decode an individual query value if it is percent-encoded.',
    ],
    faqs: [
      {
        question: 'What is the difference between host and origin?',
        answer: 'Host is the hostname plus optional port. Origin is the scheme, host, and port together, which browsers use for same-origin checks.',
      },
      {
        question: 'Can the parser read query parameters?',
        answer: 'Yes. It splits the query string into keys and values so you can inspect each parameter.',
      },
      {
        question: 'Does the parser follow redirects?',
        answer: 'No. It only analyzes the URL text. Use an HTTP client if you need to see the redirect chain.',
      },
      {
        question: 'Why did parsing fail?',
        answer: 'The string may be missing a scheme, contain spaces, or be truncated. Paste a complete absolute URL and try again.',
      },
    ],
    relatedPaths: ['/url-encoder', '/basic-auth-generator', '/user-agent-parser', '/safelink-decoder'],
  },

  '/crontab-generator': {
    seoTitle: 'Cron Expression Generator — Build and Validate Crontab Schedules',
    metaDescription: 'Generate and validate cron expressions online. Get a human-readable description of crontab schedules for Linux, CI, and Kubernetes CronJobs.',
    whatIsHeading: 'What is a cron expression generator?',
    whatIs: [
      'A cron expression describes a recurring schedule with five or six fields, such as minute, hour, day of month, month, and day of week. Cron is used by Linux crontab, CI pipelines, Kubernetes CronJobs, and many SaaS schedulers. The syntax is compact and easy to misread: `0 9 * * 1-5` means 09:00 on weekdays, while a misplaced field can run a job every minute.',
      'A cron generator and validator helps you build the expression and read it back in plain language. That feedback loop prevents expensive mistakes, such as a backup that never runs or a report that fires every hour overnight. You can start from a known pattern, adjust one field, and confirm the human-readable description before you paste the schedule into production.',
      'This tool is useful for developers, SREs, and analysts who do not write cron every day. It is also useful for reviewers who need to confirm what a pull request will schedule. Different platforms extend cron with seconds, years, or special tokens such as `@daily`. Always check the dialect your runtime expects.',
      'After you generate an expression, test it in a staging environment and watch the first few runs. Time zones matter: a schedule written in UTC will not match local office hours unless the host or CronJob is configured that way. Use the date-time converter if you need to translate a timestamp while you debug a missed run.',
    ],
    howToHeading: 'How to generate a cron expression',
    howToSteps: [
      'Enter or adjust the cron fields for minute, hour, day, month, and weekday.',
      'Read the human-readable description and confirm it matches the intended schedule.',
      'Copy the expression into crontab, CI, or a Kubernetes CronJob, and verify the timezone of the runner.',
    ],
    faqs: [
      {
        question: 'How many fields does a cron expression have?',
        answer: 'Classic crontab uses five fields. Some systems add seconds or years. Check your scheduler documentation before you paste the expression.',
      },
      {
        question: 'What does * mean in cron?',
        answer: 'An asterisk means every possible value for that field. For example, `*` in the hour field means every hour.',
      },
      {
        question: 'Why did my cron job run at the wrong time?',
        answer: 'The host timezone, daylight saving changes, or a six-field dialect are common causes. Confirm both the expression and the scheduler timezone.',
      },
      {
        question: 'Can this tool replace production monitoring?',
        answer: 'No. It helps you write and read expressions. You still need logs and alerts to confirm that jobs actually run.',
      },
    ],
    relatedPaths: ['/date-converter', '/docker-run-to-docker-compose-converter', '/random-port-generator', '/chmod-calculator'],
  },

  '/regex-tester': {
    seoTitle: 'Regex Tester — Test Regular Expressions with Live Matches',
    metaDescription: 'Test regular expressions online with sample text. Debug JavaScript regex patterns, capture groups, and flags before you ship them.',
    whatIsHeading: 'What is a regex tester?',
    whatIs: [
      'A regex tester lets you write a regular expression, apply it to sample text, and see matches immediately. Regular expressions are powerful and unforgiving. A missing escape, a greedy quantifier, or the wrong flag can match too much, too little, or nothing at all. Testing against realistic samples is faster than deploying a pattern and waiting for a bug report.',
      'Developers use a regex tester when they validate emails, extract IDs from logs, rewrite URLs, or parse configuration lines. Capture groups show which part of the match you can reuse. Flags such as global, ignore-case, and multiline change the result, so a good tester makes those options visible.',
      'This tool is useful for JavaScript regular expressions, which appear in browsers, Node.js, and many frontend validators. Other languages have similar syntax with important differences, so confirm the dialect before you copy a pattern into Python, Go, or PCRE. Start with a small sample, then add edge cases such as empty strings, Unicode, and unexpected punctuation.',
      'Regex is not always the right tool. Parsers are safer for JSON, HTML, and programming languages. Use regex for local text patterns, then keep the expression documented next to tests. If you need a reminder of tokens such as `\\d`, `+`, or lookaheads, open the regex cheatsheet linked below.',
    ],
    howToHeading: 'How to test a regular expression',
    howToSteps: [
      'Enter the pattern and choose the flags you need, such as global or ignore case.',
      'Paste sample text that includes both matching and non-matching examples.',
      'Inspect the matches and capture groups, then refine the pattern until the edge cases behave correctly.',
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
        question: 'Why does my pattern match more than I expected?',
        answer: 'Quantifiers are greedy by default, and unescaped dots match almost any character. Tighten the pattern or make the quantifier lazy.',
      },
      {
        question: 'Can regex parse HTML or JSON reliably?',
        answer: 'Not reliably. Use a real parser for nested languages. Regex is best for flat text patterns.',
      },
    ],
    relatedPaths: ['/regex-memo', '/slugify-string', '/text-diff', '/case-converter'],
  },

  '/uuid-generator': {
    seoTitle: 'UUID Generator — Create Random UUID v4 Identifiers Online',
    metaDescription: 'Generate UUID v4 identifiers online. Create one or many universally unique IDs for databases, APIs, tests, and distributed systems.',
    whatIsHeading: 'What is a UUID generator?',
    whatIs: [
      'A UUID is a 128-bit identifier written as 32 hex digits with hyphens, such as `550e8400-e29b-41d4-a716-446655440000`. Version 4 UUIDs are generated from random values and are widely used as primary keys, request IDs, and correlation IDs. A UUID generator creates these values quickly so you do not have to invent identifiers by hand.',
      'UUIDs are useful when several services create records independently and cannot share an auto-increment counter. The chance of collision is extremely small for practical workloads. Developers generate UUIDs for database seeds, test fixtures, idempotency keys, and sample API payloads.',
      'This tool can create one identifier or a batch. Copy a single UUID into a config, or copy a list into a spreadsheet or seed script. If you need sortable identifiers, consider ULID instead. If you need a short random string with a custom alphabet, use the token generator.',
      'UUIDs are identifiers, not secrets. Do not use a UUID as a password or API key unless the rest of your security model treats it as unguessable and keeps it private. For authentication tokens, generate high-entropy secrets with a dedicated token tool and store them hashed.',
    ],
    howToHeading: 'How to generate UUIDs',
    howToSteps: [
      'Choose how many UUIDs you need and any format options the tool provides.',
      'Generate the identifiers and review the output list.',
      'Copy one UUID or the full batch into your database seed, test, or API request.',
    ],
    faqs: [
      {
        question: 'Are UUID v4 values guaranteed unique?',
        answer: 'They are unique for practical purposes because the random space is huge. Systems that require a hard guarantee should still enforce uniqueness in the database.',
      },
      {
        question: 'What is the difference between UUID and ULID?',
        answer: 'UUIDs are widely supported. ULIDs are lexicographically sortable by time, which can help with indexes and log ordering.',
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
    relatedPaths: ['/ulid-generator', '/token-generator', '/mac-address-generator', '/password-strength-analyser'],
  },

  '/date-converter': {
    seoTitle: 'Timestamp Converter — Unix Time to Date and ISO 8601',
    metaDescription: 'Convert Unix timestamps to human dates and back. Translate seconds, milliseconds, ISO 8601, and local time zones online.',
    whatIsHeading: 'What is a timestamp converter?',
    whatIs: [
      'A timestamp converter translates between Unix time and human-readable dates. Unix time counts seconds or milliseconds since 1 January 1970 UTC. Logs, JWTs, databases, and APIs often store that number because it is compact and timezone-neutral. People need a converter to see whether `1710000000` is a plausible expiration time or a millisecond value that was treated as seconds.',
      'This date-time converter is useful when you debug token expiry, compare log lines from different systems, or prepare fixtures for tests. You can paste a timestamp, read the UTC and local interpretations, and copy an ISO 8601 string for documentation. The reverse direction is just as common: pick a date and get the Unix value an API expects.',
      'Timezone mistakes are a frequent source of production bugs. A timestamp is an instant; a local clock reading is not. Always confirm whether a system stores seconds or milliseconds, and whether a displayed time is UTC or local. JWT `exp` and `iat` claims are usually seconds. JavaScript `Date.now()` returns milliseconds.',
      'After you convert a value, you can paste it into a JWT parser, a cron review, or a bug report. If you are comparing two events, convert both to the same timezone before you decide which happened first.',
    ],
    howToHeading: 'How to convert a timestamp',
    howToSteps: [
      'Paste a Unix timestamp or enter a calendar date and time.',
      'Confirm whether the value is in seconds or milliseconds, then read the UTC and local results.',
      'Copy the converted date, ISO string, or timestamp into your logs, token debugger, or test fixture.',
    ],
    faqs: [
      {
        question: 'How can I tell seconds from milliseconds?',
        answer: 'Current Unix timestamps in seconds are 10 digits. Millisecond timestamps are 13 digits. If a date lands in 1970 or far in the future, the unit is probably wrong.',
      },
      {
        question: 'What is ISO 8601?',
        answer: 'ISO 8601 is a standard date-time format such as `2026-12-20T08:15:00Z`. The trailing `Z` means UTC.',
      },
      {
        question: 'Does the converter use my local timezone?',
        answer: 'It can show both UTC and local time. Use UTC when you compare systems, and local time when you talk to users.',
      },
      {
        question: 'Why does a JWT expiry look wrong?',
        answer: 'JWT `exp` is usually in seconds. If you treated it as milliseconds, the date will appear near 1970.',
      },
    ],
    relatedPaths: ['/jwt-parser', '/crontab-generator', '/chronometer', '/eta-calculator'],
  },

  '/docker-run-to-docker-compose-converter': {
    seoTitle: 'Docker Run to Compose Converter — Turn docker run into Compose YAML',
    metaDescription: 'Convert a docker run command into a docker-compose.yml file. Translate ports, volumes, env vars, and restart flags into Compose YAML.',
    whatIsHeading: 'What is a Docker run to Compose converter?',
    whatIs: [
      'A Docker run to Compose converter rewrites a `docker run` command as a `docker-compose.yml` service. Long run commands collect ports, volumes, environment variables, networks, and restart policies on one line. Compose expresses the same settings as YAML, which is easier to review, commit, and reuse across a team.',
      'Developers use this converter when a README only provides `docker run`, when they promote a local experiment into a repeatable stack, or when they need to add a second service later. Instead of translating every flag by hand, they paste the command and start from generated Compose YAML.',
      'The converter maps common flags such as `-p`, `-v`, `-e`, `--name`, `--restart`, and `--network`. Unusual or vendor-specific flags may need a manual pass. Always read the generated file before you run `docker compose up`, especially around bind mounts, privileged mode, and published ports.',
      'Compose is also a better fit for documentation and code review. A YAML service block shows intent more clearly than a wrapped shell command. After conversion, you can format the YAML, add health checks, and pin image tags. If you later receive Compose from a colleague, keep the file in version control rather than converting back to a one-off run command.',
    ],
    howToHeading: 'How to convert docker run to Compose',
    howToSteps: [
      'Paste the full `docker run` command, including the image name and flags.',
      'Review the generated Compose YAML for ports, volumes, environment variables, and restart policy.',
      'Save the file as `docker-compose.yml`, adjust anything the converter could not map, and start the stack with Docker Compose.',
    ],
    faqs: [
      {
        question: 'Does the converter support every docker run flag?',
        answer: 'It supports the common flags used in everyday commands. Rare or custom flags may need to be added to the Compose file by hand.',
      },
      {
        question: 'Can I convert a command that uses environment files?',
        answer: 'Inline `-e` variables usually map cleanly. If the command depends on a local env file, add `env_file` to the Compose service after conversion.',
      },
      {
        question: 'Should I commit the generated Compose file?',
        answer: 'Yes, after you review it. Pin image tags, remove secrets, and keep credentials in environment variables or a secret store.',
      },
      {
        question: 'Is Docker Compose the same as docker compose?',
        answer: 'Modern Docker includes the Compose plugin as `docker compose`. Older installs used the standalone `docker-compose` binary. The YAML format is the same idea.',
      },
    ],
    relatedPaths: ['/yaml-prettify', '/crontab-generator', '/random-port-generator', '/chmod-calculator'],
  },

  '/llm-token-counter': {
    seoTitle: 'LLM Token Counter & Cost Estimator — Compare GPT-6, Claude 5, Gemini 4, DeepSeek V4, and Grok 4.7',
    metaDescription: 'Estimate prompt tokens and compare costs for OpenAI GPT-6, Claude 5, Gemini 4, DeepSeek V4, and Grok 4.7. Runs privately in your browser with custom rates.',
    whatIsHeading: 'What is an LLM token counter and cost estimator?',
    whatIs: [
      'An LLM token counter estimates how many tokens a prompt or completion will consume, then turns that estimate into a dollar cost. Providers bill by tokens, not by characters or words, so a short-looking prompt can still be expensive if it includes code, punctuation, or long identifiers. This page counts characters, words, and lines, then applies a documented client-side heuristic so you can compare models before you spend API credits.',
      'The estimator splits text on whitespace and punctuation, then approximates subword pieces with a four-character rule similar to common GPT-style tokenizers. That method is labeled on the page because it is not an official tokenizer. Official counts from OpenAI, Anthropic, Google, DeepSeek, or xAI can differ, especially for non-English text, emoji, or dense source code. Use the estimate for planning, then confirm with the provider tokenizer when an invoice must be exact.',
      'The cost table compares OpenAI GPT-6.3 Astra, GPT-6.2 Sol, and GPT-6 Luna; Anthropic Claude Opus 5.6, Claude Sonnet 5.6, and Claude Haiku 5.5; Google Gemini Carbon and Gemini Hydrogen; DeepSeek-V4-Pro and DeepSeek-V4.1-Flash; and xAI Grok 4.7. Each row shows input cost, output cost, total per request, and cost per 1,000 requests. You can enter expected output tokens or derive them from a prompt multiplier, and a custom $/1M override can model a private rate card.',
      'Pricing is a reference snapshot, not a live quote. The page shows the reference date and notes that list prices change, some models use tiered, peak, or long-context rates, and batch or cached-input discounts are not included. Because the calculation stays in the browser, you can paste internal prompts without sending them to a third-party estimator.',
    ],
    howToHeading: 'How to estimate tokens and cost in three steps',
    howToSteps: [
      'Paste a prompt or load the sample. Review character, word, line, and estimated token counts, and read the estimation-method note.',
      'Set expected output tokens or enable the multiplier. Optionally add custom input and output rates per million tokens.',
      'Compare the cost table, then copy the summary for budgeting. Recheck official provider pricing before you commit spend.',
    ],
    faqs: [
      {
        question: 'Are the token counts identical to ChatGPT or Claude?',
        answer: 'No. This tool uses a labeled client-side heuristic. Official tokenizers can produce different counts, especially for code, Unicode, or non-English text.',
      },
      {
        question: 'Does the estimator send my prompt to an API?',
        answer: 'No. Counting and cost math run entirely in your browser. Nothing is uploaded to DevToolsAI or to a model provider.',
      },
      {
        question: 'Why can the live API bill differ for long prompts or peak hours?',
        answer: 'This table uses OpenAI standard rates up to 272K input tokens, Claude Haiku 5.5 base rates for prompts of 100K tokens or less, Grok 4.7 base rates under 200K tokens, and DeepSeek V4 peak cache-miss rates (off-peak is 50% lower). Recheck the provider page when a request crosses those thresholds.',
      },
      {
        question: 'Can I model a negotiated enterprise rate?',
        answer: 'Yes. Enter custom input and output prices per million tokens. The table adds a Custom rates row using the same token counts.',
      },
      {
        question: 'Does the cost include cached tokens or batch discounts?',
        answer: 'No. The comparison uses the listed standard, base, or peak cache-miss prices for input and output tokens. Apply cache, batch, or committed-use discounts separately.',
      },
    ],
    relatedPaths: ['/prompt-template-editor', '/llm-json-fixer', '/llm-schema-generator', '/sse-stream-parser'],
  },

  '/json-to-types': {
    seoTitle: 'JSON to TypeScript, Go, Pydantic, and Zod — Generate Types from JSON',
    metaDescription: 'Paste JSON and generate TypeScript interfaces, Go structs, Pydantic models, or Zod schemas. Nested objects, optional fields, and validation errors stay in your browser.',
    whatIsHeading: 'What is a JSON to types converter?',
    whatIs: [
      'A JSON to types converter reads a sample object or array and writes the type definitions your code needs. API payloads, fixtures, and webhook bodies often arrive before the TypeScript interface, Go struct, Pydantic model, or Zod schema exists. Generating those definitions from real JSON is faster than typing every field by hand, and it reduces mismatches between documentation and implementation.',
      'This tool accepts a JSON object or array, reports a clear error when the document is invalid, and lets you switch the output target without leaving the page. TypeScript can emit either an interface or a type alias. Go output includes json tags. Python output uses Pydantic v2 BaseModel classes with typing. Zod output builds z.object schemas and inferred TypeScript types. You can rename the root type, mark missing array fields as optional, keep nulls as nullable, and extract nested objects into named types.',
      'Sample presets cover a nested object and an array of similar records. Arrays are useful because real APIs often omit optional keys on some items. When optional-field handling is on, a key that appears in only some objects becomes optional in the generated type. Nested extraction keeps large payloads readable: a profile object becomes its own type instead of an inline blob. After generation, copy the result into your editor and tighten names, brands, or branded IDs as needed.',
      'The converter runs locally, so you can inspect private payloads on a locked-down machine. It infers types from the sample you paste; it cannot know business rules that are absent from the JSON. Review unions, dates stored as strings, and numeric IDs before you treat the output as a contract. If you later need to inspect or minify the same document, use the related JSON tools linked below.',
    ],
    howToHeading: 'How to generate types from JSON',
    howToSteps: [
      'Paste valid JSON or load a sample object or array. Fix any syntax error the validator reports.',
      'Choose TypeScript, Go, Pydantic, or Zod, then set the root name and optional, nullable, or nested-extraction options.',
      'Copy the generated types into your project and adjust names or stricter constraints that the sample cannot infer.',
    ],
    faqs: [
      {
        question: 'What happens if the JSON is invalid?',
        answer: 'The tool shows a validation error and does not emit types. Fix quotes, commas, or brackets, then paste again.',
      },
      {
        question: 'How are arrays of objects handled?',
        answer: 'The converter merges keys across items. Fields missing from some items can be marked optional when that option is enabled.',
      },
      {
        question: 'Does Go output use pointers for optional fields?',
        answer: 'When nullable or optional handling is on, optional or null-capable fields are emitted as pointers so missing JSON values can be distinguished.',
      },
      {
        question: 'Is Pydantic v1 supported?',
        answer: 'The generator targets Pydantic v2 BaseModel classes with standard typing. Adapt validators or Config classes yourself if you still use v1.',
      },
      {
        question: 'Can I generate types from a JSON array root?',
        answer: 'Yes. An array root produces an item type and a root alias or collection type, depending on the selected target.',
      },
    ],
    relatedPaths: ['/json-prettify', '/json-to-csv', '/json-to-yaml-converter', '/json-diff'],
  },

  '/curl-to-code': {
    seoTitle: 'cURL to Fetch, Axios, and Python Requests Converter',
    metaDescription: 'Paste a curl command and generate JavaScript fetch, Axios, or Python requests code. Supports headers, JSON bodies, basic auth, query flags, and form data.',
    whatIsHeading: 'What is a cURL to code converter?',
    whatIs: [
      'A cURL to code converter turns a shell request into application code. Docs, browser exports, and support tickets often share a curl command because it is compact and easy to paste. Application code needs the same method, URL, headers, and body expressed as fetch, Axios, or Python requests. Translating flags by hand is slow, especially when quotes, continued lines, or JSON payloads are involved.',
      'This converter tokenizes a curl command, including multi-line commands that use backslash continuations. It understands -X or --request, -H or --header, -d and the common --data variants, -u or --user, -G or --get, query strings, JSON bodies, and -F form fields. Sample presets cover a GET with headers and a POST with JSON plus authorization. If the command is missing a URL or has an unclosed quote, the page shows an error instead of generating broken code.',
      'The generated snippets are meant to be readable starting points. Fetch output includes a basic ok check and JSON parsing. Axios output uses a single config object. Python output uses requests with headers and either json= or data= depending on the body. You still need to add retries, timeouts, and secret handling that belong in your application, not in a copied shell command.',
      'Conversion happens in the browser, which is useful when the curl command contains a temporary token you do not want to paste into a remote converter. Treat generated Authorization headers as sensitive. After you have working code, you can format related JSON bodies with the JSON tools, or build a tagged campaign URL with the UTM builder if the request is part of a marketing workflow.',
    ],
    howToHeading: 'How to convert curl to code',
    howToSteps: [
      'Paste a curl command or load a GET or POST sample. Keep quotes and continued lines intact.',
      'Choose fetch, Axios, or Python requests and review the generated method, headers, and body.',
      'Copy the snippet into your project, replace secrets with environment variables, and add the error handling your app requires.',
    ],
    faqs: [
      {
        question: 'Does the converter execute the HTTP request?',
        answer: 'No. It only translates the command into source code. Your application or HTTP client still performs the request.',
      },
      {
        question: 'Are Windows curl.exe commands supported?',
        answer: 'Most flags are the same. If the command uses caret continuations or cmd-specific quoting, normalize it to a POSIX-style curl command first.',
      },
      {
        question: 'How is HTTP basic auth handled?',
        answer: 'A -u user:password flag becomes an Authorization Basic header in the generated code, matching curl default behavior.',
      },
      {
        question: 'What if my curl command uses uncommon flags?',
        answer: 'Common request flags are mapped. Obscure or transfer-only flags may be ignored, so review the output before you run it.',
      },
    ],
    relatedPaths: ['/json-prettify', '/basic-auth-generator', '/url-parser', '/http-status-codes'],
  },

  '/prompt-template-editor': {
    seoTitle: 'Prompt Template Editor & Compressor — Fill {{variables}} and Shrink Prompts',
    metaDescription: 'Write prompt templates with {{variable}} placeholders, preview the rendered prompt, and compress whitespace or filler phrases with live token savings.',
    whatIsHeading: 'What is a prompt template editor?',
    whatIs: [
      'A prompt template editor lets you write a reusable instruction once and fill in the changing parts later. Placeholders such as {{language}} or {{customer_name}} keep the structure stable while the details change. That is useful for code review prompts, support replies, SEO briefs, and any workflow where the same skeleton is reused many times a day.',
      'This editor detects unique {{variable}} names and creates an input for each one. As you type values, the rendered prompt updates immediately. Sample presets cover a code review, a support reply, and an SEO brief so you can see the placeholder style without starting from a blank page. Unknown placeholders stay visible in the preview, which makes missing values obvious before you copy the prompt into a model.',
      'The compressor is a separate, still client-side step. You can collapse repeated spaces, trim trailing whitespace, reduce extra blank lines, normalize markdown bullets, and optionally trim common filler phrases such as please or kindly. A savings badge shows before-and-after character counts and estimated tokens, so you can see whether compression actually helps. Compression is conservative by default: it does not rewrite the meaning of the prompt unless you enable filler trimming.',
      'Because rendering and compression stay on your device, you can draft prompts that include internal product names or customer context without sending them to a remote editor. Copy either the rendered prompt or the compressed version. If you then want a cost estimate, paste the final text into the LLM token counter. If the prompt includes JSON examples, format those snippets with the JSON tools first so the model sees clean structure.',
    ],
    howToHeading: 'How to edit and compress a prompt template',
    howToSteps: [
      'Write a template with {{variable}} placeholders or load a sample preset.',
      'Fill the generated variable inputs and review the live rendered prompt.',
      'Choose compressor options, check the savings badge, then copy the rendered or compressed prompt.',
    ],
    faqs: [
      {
        question: 'Which placeholder syntax is supported?',
        answer: 'The editor looks for {{variable}} names that start with a letter or underscore and may include numbers. Spaces inside the braces are ignored.',
      },
      {
        question: 'Does compression change the meaning of my prompt?',
        answer: 'Whitespace and markdown cleanup usually preserve meaning. Filler-phrase trimming is optional and can remove polite wording, so review the result before you send it.',
      },
      {
        question: 'Are token savings exact?',
        answer: 'No. The badge uses the same style of client-side estimate as the token counter. Official tokenizer counts can differ.',
      },
      {
        question: 'Can I reuse a template with different values?',
        answer: 'Yes. Change the variable inputs and copy a new rendered prompt. The template itself stays unchanged.',
      },
    ],
    relatedPaths: ['/llm-token-counter', '/llm-json-fixer', '/sse-stream-parser', '/json-prettify'],
  },

  '/utm-link-builder': {
    seoTitle: 'Bulk UTM Link Builder — Campaign URLs with Presets and CSV Export',
    metaDescription: 'Build single or bulk UTM links for Google Ads, newsletters, X, Product Hunt, and Reddit. Preserve query params and hashes, then copy URLs or export CSV.',
    whatIsHeading: 'What is a UTM link builder?',
    whatIs: [
      'A UTM link builder adds campaign parameters to a URL so analytics tools can attribute visits to a source, medium, and campaign. The standard fields are utm_source, utm_medium, utm_campaign, utm_term, and utm_content. Without a consistent builder, teams often mistype parameters, drop existing query strings, or lose hash fragments that the landing page needs.',
      'This tool supports a single URL or bulk mode. In bulk mode you can paste several base URLs and define several campaign rows; the builder emits every combination. Quick presets fill common patterns for Google Ads, newsletters, X / Twitter, Product Hunt, and Reddit. A lowercase and slugify toggle keeps campaign names consistent. Existing query parameters and hash fragments are preserved, and invalid URLs produce a clear error instead of a broken link.',
      'After generation you can copy one URL, copy every successful URL, or export a CSV with the base URL, campaign, generated URL, and any error. That CSV is useful when a launch needs dozens of tagged links for partners, ads, and social posts. Because the work happens in the browser, unreleased campaign names stay on your machine until you choose to share them.',
      'UTM parameters do not replace a clean landing page or a correct analytics setup. Use lowercase values, avoid spaces, and keep campaign names stable for the life of a report. If you need to inspect a generated URL, open the URL parser. If you need to encode a value that already contains reserved characters, the URL encoder can help before you paste it into another system.',
    ],
    howToHeading: 'How to build UTM links',
    howToSteps: [
      'Enter one base URL, or enable bulk mode and paste several URLs plus campaign rows.',
      'Fill the UTM fields or apply a preset. Optionally slugify values and confirm the URL is valid.',
      'Copy individual links, copy all generated URLs, or export the CSV for your campaign sheet.',
    ],
    faqs: [
      {
        question: 'Does the builder overwrite existing query parameters?',
        answer: 'Existing non-UTM parameters stay in place. If a UTM key is already present, the new value replaces it so the campaign tags stay consistent.',
      },
      {
        question: 'Are hash fragments preserved?',
        answer: 'Yes. A URL such as https://example.com/page#pricing keeps the fragment after UTM parameters are added.',
      },
      {
        question: 'What does bulk mode generate?',
        answer: 'Bulk mode builds the cartesian product of base URLs and campaign rows, so two URLs and two campaigns produce four tagged links.',
      },
      {
        question: 'Should UTM values be lowercase?',
        answer: 'Lowercase slug values are easier to group in analytics. The slugify toggle applies that convention automatically.',
      },
    ],
    relatedPaths: ['/url-parser', '/url-encoder', '/slugify-string', '/meta-tag-generator'],
  },

  '/svg-optimizer-converter': {
    seoTitle: 'SVG Optimizer & JSX Converter — Minify SVG, React Components, and Data URIs',
    metaDescription: 'Optimize SVG markup in the browser, preview it on light, dark, or checkerboard backgrounds, and copy React JSX or data URI output with size savings.',
    whatIsHeading: 'What is an SVG optimizer and converter?',
    whatIs: [
      'An SVG optimizer removes markup that does not affect the drawing: comments, XML declarations, editor metadata, proprietary attributes, and redundant whitespace. Design tools often export verbose SVG. Shipping that extra text increases page weight and makes diffs noisy. A careful optimizer shrinks the file while keeping a valid SVG that still renders.',
      'This tool pastes raw SVG, shows a sanitized live preview, and reports original versus optimized byte size plus the percentage saved. Preview backgrounds include light, dark, and checkerboard so transparent icons are easy to inspect. Optimization options can be toggled independently, including an optional cleanup that derives a viewBox from width and height and then removes those size attributes when a viewBox is present.',
      'After optimization you can switch the output. Optimized SVG is ready for HTML or a sprite. React JSX or TSX converts attributes such as stroke-width and fill-rule to camelCase, maps class to className, and can add TypeScript SVG props. Data URI output includes both URL-encoded and Base64 data:image/svg+xml values plus a CSS background-image snippet. One-click copy keeps the chosen format ready for a component file or stylesheet.',
      'The optimizer is intentionally conservative. It does not rewrite path data or drop unknown attributes that might be required for animation or accessibility. Invalid markup produces an error instead of a guessed repair. Preview uses sanitization so unexpected scriptable content is not executed. If you need a simple placeholder graphic rather than an optimized icon, use the SVG placeholder generator linked below.',
    ],
    howToHeading: 'How to optimize and convert SVG',
    howToSteps: [
      'Paste SVG markup or load the sample icon. Confirm the preview renders on the background you prefer.',
      'Toggle optimization options and compare original versus optimized size.',
      'Choose Optimized SVG, React JSX / TSX, or Data URI, then copy the output into your project.',
    ],
    faqs: [
      {
        question: 'Will optimization break my SVG?',
        answer: 'The default cleanup removes comments, metadata, and editor attributes. It does not rewrite path geometry. Always preview the result before you replace a production asset.',
      },
      {
        question: 'Why convert width and height to viewBox?',
        answer: 'A viewBox lets CSS scale the icon cleanly. If width and height are numeric and no viewBox exists, the tool can create one and then drop the fixed size attributes.',
      },
      {
        question: 'Does the JSX output work with React?',
        answer: 'Yes. Hyphenated SVG attributes become camelCase, class becomes className, and optional TypeScript props use SVGProps.',
      },
      {
        question: 'When should I use a data URI?',
        answer: 'Use a data URI for small icons in CSS or HTML when you want to avoid an extra network request. Large illustrations are usually better as separate files.',
      },
      {
        question: 'Is the preview safe?',
        answer: 'The preview sanitizes SVG before rendering. Still treat untrusted SVG with the same caution you would use for any pasted markup.',
      },
    ],
    relatedPaths: ['/svg-placeholder-generator', '/html-entities', '/base64-file-converter', '/html-wysiwyg-editor'],
  },
};

export const coreToolSeo: Record<string, ToolSeoContent> = {
  ...baseCoreToolSeo,
  ...aiToolSeo,
  ...topToolSeo,
};
