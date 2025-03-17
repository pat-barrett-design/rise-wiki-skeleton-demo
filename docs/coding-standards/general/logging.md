---
title: Logging
sidebar_position: 1
---

Logging information is critical to understanding the runtime state of an application and for debugging issues in the event of a failure. It is important that log formats are consistent so they can be easily consumed by monitoring tools and humans alike to make sense of the state of a running program.

All logs in Rise are stored in JSON format. The logs are collected using [Open Telemetry log collectors](https://opentelemetry.io/docs/specs/otel/logs/) and are stored in a [Clickhouse database](https://clickhouse.com/docs). Logs are then made visible using a set of [Grafana dashboards](../../docs/observability/monitor.md).

## Structure

Logs are captured and stored using the standard [OpenTelemetry log record definition](https://opentelemetry.io/docs/specs/otel/logs/data-model/#log-and-event-record-definition).

| Field name           | Description |
| ----------           | ----------- |
| Timestamp            | Time when the event occurred. |
| TimestampTime        | Time when the event was observed. |
| TraceId              | Request trace id. |
| SpanId               | Request span id. |
| TraceFlags           | W3C trace flag. |
| SeverityText         | The severity text (also known as log level). |
| SeverityNumber       | Numerical value of the severity. |
| Body                 | The body of the log record. |
| Resource             | Describes the source of the log. |
| InstrumentationScope | Describes the scope that emitted the log. |
| Attributes           | Additional information about the event. |

:::note
We are currently using OpenTelemetry version 1.29 and some fields may not exactly match the latest specification.
:::

## Log messages

Log messages give us critical insight into the state and operation of a running application. Having descriptive, accurate and intentional logs can make the difference of understanding and quickly remediating an issue versus having a prolonged indident with a lengthy debugging operation. For this reason, all log messages in Rise need to follow a consistent format with very explicit and intentional messages to make debugging as easy as possible.

### Format

In general, logs should follow the following format. The numbers below the message correlate to the notes in the table below.

```
<action>. Parameters: x=${x}, y=${y}. Reason: ${e}
   ^    ^     ^     ^  ^    ^       ^   ^
   |    |     |     |  |    |       |   |
   1    2     3     4  5    6       7   8
```

| Note | Description |
| ---- | ----------- |
| 1 | Describes what this log message is doing. The action should use the present tense and an [active voice](https://en.wikipedia.org/wiki/Active_voice). Error logs should generally start with "Failed to ...". The use of "Unexpected error" is discouraged as usually all errors are _unexpected_. Also the use of "Error ..." is discouraged as the log level is already _error_ and this is redundant. |
| 2 | The use of the period delineates the end of the action and the beginning of the next section. |
| 3 | _(Optional)_ The parameters section can be used to provide key debugging evidence to recreate issues observed at runtime. This section is a list of key value pairs separated by commas (item 6) to show critical runtime state. **Important** these parameters must not contain [PII](https://en.wikipedia.org/wiki/Personal_data), however, identifiers like the user's UUID token or account UUID token are permitted. |
| 4 | The colon is used to delimit the section prefix from the list of key-value pairs. |
| 5 | Each parameter is a key-value pair connected with an equals sign `=`. The value must be in a string format and should be in quotes if it contains text that would interfere with the log's format such as periods, commas, spaces or colons. |
| 6 | Each parameter needs to be separated by a comma and a space to indicate the end of one parameter and the beingging of another. The addition of a space makes it easier for human readability when quickly scanning logs. |
| 7 | The parameters section must end with a period to indicate the end of the parameter list. |
| 8 | _(Required for errors)_ The reason section details a more specific reason for this log statement. This is generally used for error logs, but could be used for any log level. For error logs, this should be the error message without a stack trace (stack traces make the log message very hard to decipher). Similarly to the parameters section, the section header ends with a colon. |


### Logging examples

The following examples demonstrate logs with consistency that follow the convention

**Info**

_Java_
```java
LOG.infov("Sending HTTP proxy request. Parameters: method={0}, url={1}", method.toString(), url);
```

_JavaScript_
```javascript
logger.info(`Sending HTTP request. Parameters: method=${method}, url=${url}`);
```

**Warn**

_Java_
```java
LOG.warn("Unable to get account id. Reason: X-Account-Id header is not present");
```

_JavaScript_
```javascript
logger.warn(`Ignoring invalid shell request. Parameters: appId=${appId}, pageId=${pageId}`);
```

**Error**

_Java_
```java
LOG.errorv("Failed to unsubscribe contact. Parameters: contactId={0}. Reason: {1}", contactId, e.getMessage());
```

_JavaScript_
```javascript
logger.error(`Failed to parse website from account data. Parameters: website=${website}`);
```
