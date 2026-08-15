# 🔴⚪ Pokédex

A command-line Pokédex built with **TypeScript** as part of the [Boot.dev](https://www.boot.dev/) TypeScript course.

The project consumes the **PokéAPI** to explore Pokémon data through a CLI interface.

## Features

* Browse Pokémon locations
* Explore Pokémon available in different areas
* Catch Pokémon and build your collection
* Inspect information about caught Pokémon
* Navigate through API-powered data using CLI commands
* In-memory caching to reduce unnecessary API requests

## Tech Stack

* **TypeScript**
* **Node.js**
* **PokéAPI**
* **npm**
* **Git**

## What I Learned

Some of the concepts I practiced:

* Type annotations and type inference
* Interfaces and custom types
* Generics
* Type-safe functions
* Type narrowing
* Working with asynchronous code
* Promises and `async`/`await`
* Fetching and working with API data
* JSON parsing
* Error handling
* Modular application architecture
* Node.js and npm
* Caching API responses
* Building an interactive command-line application

## Getting Started

### Prerequisites

Make sure you have **Node.js** installed.

### Installation

Clone the repository:

```bash
git clone <your-repository-url>
cd <repository-name>
```

Install dependencies:

```bash
npm install
```

### Run

Start the application with:

```bash
npm run start
```

Then use the available CLI commands to explore the Pokédex.

## Project Structure

```text
.
├── src/
│   ├── commands/
│   │   ├── command_catch.ts
│   │   ├── command_exit.ts
│   │   ├── command_explore.ts
│   │   ├── command_help.ts
│   │   ├── command_inspect.ts
│   │   ├── command_map.ts
│   │   ├── command_mapb.ts
│   │   └── command_pokedex.ts
│   ├── getCommands.ts
│   ├── main.ts
│   ├── pokeapi.ts
│   ├── pokecache.test.ts
│   ├── pokecache.ts
│   ├── repl.test.ts
│   ├── repl.ts
│   └── state.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Credits

Built while learning TypeScript through **Boot.dev**.

Pokémon data provided by **PokéAPI**.

---

*Built as a learning project while exploring TypeScript and backend development.*
