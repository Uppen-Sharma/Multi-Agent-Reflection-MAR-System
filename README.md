# Multi-Agent Reflection (MAR) System

## Overview

This project is a Multi-Agent Reflection (MAR) system built with Node.js, TypeScript, and Ollama. Its purpose is to use multiple AI agents to iteratively collaborate, critique, and refine complex AI generations (like formal academic writing or mathematical proofs) using locally running Large Language Models (LLMs) such as Llama 3.1.

## Architecture

Instead of yielding a single-shot generation, this project delegates the work to several distinct AI "personas" that analyze and refine the output:

- **Producer Agent**: Generates the initial draft based on the assigned task (e.g., acting as a Mathematics Research Expositor).
- **Critic Agents**: Specialized agents that review the draft from specific angles. Examples include _Mathematical Rigor_, _Notation & Definitions_, _Failure Cases_, and _Tone & Discipline_.
- **Evaluator / Supervisor Agent**: Acts as a strict judge (e.g., an "Adversarial Journal Referee"). It reviews the Producer's draft and the Critics' feedback, deciding whether to reject and request another revision or finally approve it.
- **Coordinator**: Manages the multi-agent loop, passing drafts and feedback back and forth up to a configured maximum number of iterations.

## Prerequisites

- Node.js (v18+)
- Local Ollama instance running with the configured model.

## Installation

1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Ensure your Ollama instance is running locally (`ollama serve`) with the required model available.

## Configuration

The `src/config.ts` controls the behavior of the system, including:

- **Model Selection:** Set the local LLM model to be used (default is `llama3.1:8b-instruct-q4_K_M`).
- **Task Definition:** Define the task you want the multi-agent system to accomplish.
- **Agent Personas:** Set up the Producer, Evaluator, and Critic personas.
- **Iterations:** Define the minimum and maximum iteration limits for the refinement cycle.

## Usage

Start the system by running:

```bash
npm start
```

Upon execution, the system initializes all agents, kicks off the iterative process, and writes the entire history of the debate—including initial drafts, critic objections, evaluator feedback, and the final refined output—into a local Markdown file named after the requested task.
