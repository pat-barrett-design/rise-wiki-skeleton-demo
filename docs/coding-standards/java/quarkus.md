---
title: 'Quarkus'
sidebar_position: 1
---

## Resource files

We should keep business logic on Resource classes to the minimum.
It should only hold code to serialize and deserialize payloads/responses and define the API contract.

Logic should go into `Service` classes to simplify testing and to be able to extend and reuse functionality.

> Please annotate each Resource file with `@Authenticated` and explicitly disable Auth
> with `@PermitAll` on each public endpoint.

## CDI (Context and dependency injection)

The usage of context and dependency injection is highly recommended

The following annotations are preferred
```
@ApplicationScoped //To mark a class to be managed by CDI
@Inject            //To use a CDI Bean in another class
```
Usage of interfaces is highly recommended since it simplifies testing and makes the code extendable and easily modifiable.

## Serialization and deserialization

All things serialization and deserialization must be achieved with [Jackson](https://github.com/FasterXML/jackson)
Some of the most important recommendations are:

- Avoid creating new instances of `ObjectMapper` and always reuse the CDI managed one.
- Avoid importing any other dependency or using toString override to serialize objects.
- All JSON properties should be in **camel case** if you need to parse a request/reponse body that includes different format
  The usage of `@JsonAlias` annotation is recommended.

## Lombok

We allow the use of [Lombok](https://projectlombok.org/) as a dependency, and it's usage is preferable
over "vanilla" Java code (getters, setters, etc.)
> Note: Think twice before adding complex behavior with Lombok in that case verbose code is preferred.

## Unit tests

We should thrive to always write unit tests for the code we write.
Given our fast pace we currently don't have any code coverage tool setup, but we could add one in the near future.

You can run the test by running:
```
./mvnw test
./mvnw test -Dtest="TestClassName#TestMethodName" //To run a specific test
```
