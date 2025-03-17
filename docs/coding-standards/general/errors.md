---
title: Errors
sidebar_position: 2
---

Some code we write relies on external systems and is subject to possible failure that needs to be accounted for by the calling code. This blocks of code anticipate errors by wrapping code in try-catch blocks that catch exceptions for failures so that the program can respond to them. Frequently such code might have multiple calls in close proximity that can fail in different ways. It can be tempting to have a single large try-catch block that runs all of these commands. In the event this code does encounter an error, having a large try-catch block makes it very challenging to determine the exact cause. Any of the independent failure points could have encountered an exception triggering the catch block.

Instead, keep try-catch blocks as tight as possible around code that can fail so that each possible failure can be handled appropriately. Treat the region of the try block as a _critical region_ that you want to minimize as much as possible so the program can resume normal, safe operations.


### Try-Catch examples

This is a bad use of a try-catch that combines multiple fetch statements into a single block making it impossible to determine which failed.

```java
String retrieveEmailUrl = String.format("/rest/v3/accounts/%s/emails?source_campaign_id=%s", accountId, emailId);
String createEmailUrl = String.format("/rest/v3/accounts/%s/emails", accountId);
try {
  ProxyResponse emailsResponse = client.get(retrieveEmailUrl);
  ProxyResponse copyResponse = client.post(createEmailUrl, emailResponse.getBodyString(), "application/json");
} catch (Exception e) {
  LOG.errorv("Email copy failed. Parameters: accountId={0}, emailId={1}. Reason: {2}", accountId, emailId, e.getMessage());
  return Response.serverError().entity(new HttpError("Failed perform email copy")).build();
}
```

Here is a better version of the above code that separates the try-catch per request so we can easily identify the failure.

```java
String retrieveEmailUrl = String.format("/rest/v3/accounts/%s/emails?source_campaign_id=%s", accountId, emailId);
String createEmailUrl = String.format("/rest/v3/accounts/%s/emails", accountId);
try {
  ProxyResponse emailsResponse = client.get(retrieveEmailUrl);
} catch (Exception e) {
  LOG.errorv("Failed to read email. Parameters: accountId={0}, emailId={1}. Reason: {2}", accountId, emailId, e.getMessage());
  return Response.status(Response.Status.NO_CONTENT).build();
}

try {
  ProxyResponse copyResponse = client.post(createEmailUrl, emailResponse.getBodyString(), "application/json");
} catch (Exception e) {
  LOG.errorv("Failed to copy email. Parameters: accountId={0}, emailId={1}. Reason: {2}", accountId, emailId, e.getMessage());
  return Response.serverError().entity(new HttpError("Failed perform email copy")).build();
}
```

The second version has more syntax but is able to easily distinguish between failures. This allows it to log better error statements and return a better error to the client caller.
