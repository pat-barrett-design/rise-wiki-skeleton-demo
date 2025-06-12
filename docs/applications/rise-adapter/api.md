---
title: API Best Practices
sidebar_position: 3
---

## URI

REST APIs use Uniform Resource Identifiers (URIs) to address resources.
When resources are named well, an API is intuitive and easy to use. If done poorly, that same API can be challenging to use and understand.

### What is a resource?

Resources in the context of APIs are the data or objects that an API can provide or manipulate. Resources can be tangible entities like products, or abstract concepts like authentication tokens.
Resources are the core of an API, and endpoints are what allow users to access and modify them.

### Consistency is the key

Use consistent resource naming conventions and URI formatting for minimum ambiguity and maximum readability and maintainability.

### Singleton and collection resources

A resource can be a singleton or a collection.

```
/accounts        //is a collection resource
/accounts/{id}	 //is a singleton resource
```

A resource may contain sub-collection resources also.

For example, sub-collection resource `users` of a particular `account` can be identified using the URN `/accounts/{accountId}/users`.

Similarly, a singleton resource `user` inside the sub-collection resource `accounts` can be identified as follows: `/accounts/{accountId}/users/{userId}`.

```
/accounts             //is a collection resource
/accounts/{id}/users  //is a sub-collection resource
```

> Use the “plural” name to denote the collection or sub-collection archetype.

### Use lowercase letters

When convenient, lowercase letters should be consistently preferred in URI paths.

### Use hyphens (-) to improve the readability of URIs

To make your URIs easy for people to scan and interpret, use the hyphen (-) character to improve the readability of names in long-path segments.

```
http://api.example.com/devicemanagement/manageddevices
http://api.example.com/device-management/managed-devices //preferable
```

Do NOT use underscores, It’s possible to use an underscore in place of a hyphen to be used as a separator - But depending on the application’s font, it is possible that the underscore (\_) character can either get partially obscured or completely hidden in some browsers or screens.

### Do not use verbs in the URI

We should not use URIs to indicate a CRUD function. URIs should only be used to identify the resources and not any action upon them uniquely.

We should use HTTP request methods to indicate which CRUD function is performed.

```
GET /device-management/managed-devices  			//Get all devices
POST /device-management/managed-devices  			//Create new Device
GET /device-management/managed-devices/{id}  		//Get device for given Id
PUT /device-management/managed-devices/{id}  		//Update device for given Id
DELETE /device-management/managed-devices/{id}  	//Delete device for given Id
```

In cases, where we need to perform some action that does not apply naturally to the definition of resources, we can create the custom URIs that can be considered nouns/resources and perform an action over them.

For example, instead of invoking `/scripts/{id}/execute` , we can create a resource for all scripts currently executing and submit a script to it if we want to execute a script.

```
/device-management/managed-devices/{id}/scripts/{id}/execute	//DON'T DO THIS!
/device-management/managed-devices/{id}/scripts/{id}/status		//POST request with requesbody -> { action: execute }
```

### Use query parameters to filter collections

Often, you will encounter requirements where you will need a collection of resources sorted, filtered, or limited based on some specific resource attribute.

For this requirement, do not create new APIs – instead, enable sorting, filtering, and pagination capabilities in resource collection API and pass the input parameters as query parameters. e.g.

```
GET /employees?filter[email]=*@dundermifflin.com&filter[name]=Michael*,Dwight&page[limit]=10&page[from]=20&sort=-hiredAt,name&query=party
```

Breaking it down, we should support `filter`, `page`, `sort`, and `query`()

- In each case we do try to use this [query param family concept](https://jsonapi.org/format/#query-parameters-families) (except for `query`).
- We should generally try to assume that all filters are property path references on the object itself, as opposed to otherwise magic values. For example `filter[name]=Michael` or `filter[branch.name]=scranton`.
- Notice that wildcards are potentially available in field filters.
- Whenever an additional query param is added, it should always apply to further narrow or limit the scope of the query. in other words, they should be ANDed together. So if we were to support `filter[type]=1&filter[type]=2` it means that the resource has to have both `type 1` AND `type 2`.
- `filter[type]=1,2,3` with comma separated can work like the OR version.
- `query` to perform a more generic search across multiple fields defined by the backend

## Responses

### Adapter Success Response

```
{
  data: T;
  cursors?: {
    self?: string;
    next?: string;
    previous?: string;
  };
  totalCount?: number;
}
```

All successful responses should be in the [AdapterSuccessResponse](https://github.roving.com/rise/rise-adapter/blob/main/src/main/java/com/ctct/dto/generic/AdapterSuccessResponse.java) format. Any data that is null in the response will not be returned.

**data**

Your returned data. List endpoints should return an array. The generic type should match a DTO in the project. See [DTO Best Practices](dto) for more information.

**cursors**

Object containing self/next/previous cursors for the data.

**totalCount**

Only present on responses that use cursors. The total available number of data in the service.
