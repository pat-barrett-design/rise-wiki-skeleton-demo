---
title: Coding Standards
sidebar_class_name: hidden
pagination_next: null
pagination_prev: null
---

# Coding Standards

Below is a list of general coding standards for all Rise code bases.

### Keep it simple, stupid (KISS)

> Code works best when its simple and easy to understand.

**Simple means:**

- Engineer for problems we do not have (you can always refactor later).
- Use easy to understand code over unnecessarily obfuscated code.
- Try and express ideas with as few edge cases and conditionals as possible.

### Naming matters

> Proper naming that defines the purpose of a variable, function, or file saves everyone a lot of time in the long run.

**Rules to follow:**

- Names must be concise and describe functionality, not implementation
- Style should follow:
  - Camel case for all variables, functions and things that change
  - Screaming snake case for things that are constant

### Fail fast

> Avoid nesting code under a ton of if statements, instead flip them around and fail as soon as the issue arrises.

**Rules to follow:**

- Fail with clear reasoning
- Make errors easy to react to with clear instructions for resolution

### Defensive programming

> Just because you wrote the code doesn't mean you know every response that your system will receive. Expect the unexpected and plan for bad results.

**Rules to follow:**

- Do not assume anything
- Do not squash errors

### Comment purposefully and strategically

> We want to write code that is self explanatory but sometimes that isn't possible. Meaningful comments enhance code readability, help onboard new team members, and simply collaboration.

**Rules to follow:**

- Document edge cases
- Document code that requires prior knowledge/research to understand

### Write less code

> Code is a liability. The more code we have the harder it is to maintain it and the the more challenging it is to understand it.

**Rules to follow:**

- Avoid temp variables
- Create reusable functions wherever repetitive functionality shows up
- Simplify complex methods and logic
