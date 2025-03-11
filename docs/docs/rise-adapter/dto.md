---
title: DTO Best Practices
sidebar_position: 4
---

## Casing

All DTOs should be in `camelCase`.

If interacting with core services that require `snake_case` you will need to make two versions of the DTO.

1. `CoreXX` version that uses `@JsonProperty`to denote the `snake_case`
2. The Rise version that is in `camelCase`

Then make a mapper using [MapStruct](https://mapstruct.org/) to convert between the two types.

## Empty values

Any empty values should be nulled.

Examples:

- `name: ""` -> `name: null`
- `favoriteFoods: []` -> `favoriteFoods: null`
- `address: {}` -> `address: null`

## Null

We should add the `@JsonInclude(JsonInclude.Include.NON_NULL)` annotation to all DTOs to prevent returning `null` in our object.
