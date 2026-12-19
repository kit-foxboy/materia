# The Materia Stack

Kit's home lab stack, made deployable for anyone using a declarative extension of the docker compose format and a custom CLI

## Overview

The Materia is a home lab stack designed for personal use but made deployable for anyone. It leverages a declarative extension of the Docker Compose format and a custom CLI to simplify deployment and management of various services and applications within a home lab environment. Currently this is just my personal stack but I'm trying to make the format more widely usable and adaptable for different home lab setups.

I was inspired by OpenTofu and Docker Compose that we can express infrastructure as code. Docker compose allows us to define and manage multi-container applications declaratively, and I wanted to extend this concept to defining the environment services should run in, making it easier to manage complex home lab setups with diverse deployment targets. The CLI complements this by providing a unified interface to manage these deployments seamlessly across different environments and tools with only one format you already know if you do this crap.

In the age of AI and the security hell we find ourselves in as devs, I wanted an easy way to isolate services from each other and from the underlying infrastructure, ensuring better security, privacy, and control over my home lab environment. I would never run an LLM outside of a strict sandbox for example, and wanted an sbx microVM to be as easy to spin up as a regular container. This approach allows me to experiment freely without compromising the integrity of my main environment, giving me the freedom to explore new technologies and setups safely (As safely as my mad science ever gets anyway).

Long-term, there is an intention to add a very user-friendly setup and management interface, making it easier for users of all skill levels to deploy and maintain their home lab stack. It's become my passion to make it extremely easy and enjoyable to self-host and federate services within a personal home lab environment. We own our tech and our data, and it's time we take it back!

## Features

- Familiar docker-compose-like syntax using x-fields that don't interfere with docker for defining services and their configurations
- Run and manage services across different environments and hardware setups with ease
- De-couple services from the deployment environment, allowing for any combination of targets in your stack to best fit your hardware and deployment needs
- Run containers, microVMs, LXC, and full VMs with equal ease. Just change the target in compose.yaml
- Modular and flexible service linking, enabling powerful combinations and synergies akin to the Materia system in Final Fantasy VII
- A CLI that uses docker, podman, sbx, and other underlying tools with the same compose commands you know
- A developer who loves to blow his computer up with experiments and rapid prototyping for your entertainment :3

## What's with the name?

Have you ever played Final Fantasy VII? Unlike older games that had job systems and fixed character roles, Final Fantasy VII introduced the Materia system, which allowed characters to equip different Materia to gain new abilities and customize their skills. Similarly, the Materia home lab stack is designed to be modular and flexible, allowing users to mix and match different services and components to suit their specific needs and preferences.

The best part of the materia system is that you can link your materia together to create powerful combinations and synergies. This self-hosting approach takes the same philosophy. De-couple services from the deployment environment, and link them together with other services to create a cohesive and powerful home lab ecosystem. You can even think of these links as a type of federation, where different services communicate with outisde their LAN environments since deployment targets are so flexible and dynamic.

## Where we're at

Because affording computer hardware requires selling one's organs on the black market, my current prototype is an M1 Mac Mini with 16GB of RAM and a 512GB SSD and a big chonky external HDD. The big challenge is that this is a far cry from the intended setup: a proxmox server with full NAS capacity and multiple VMs. Also Apple silicon being ARM-based introduces compatibility challenges with certain software and virtualization setups. But in this constrained environment is opportunity! Materia can spin up and manage services in multiple ways, adapting to the limitations and capabilities of the underlying hardware while still providing a cohesive home lab experience. This means that it's designed to work on my intended setup or the random potato laptop you found in your garage.

I've chosen TypeScript and Bun for the CLI and scripts, mostly just because of familiarity and portability. Python or Rust are arguably more appropriate and I'll explore that in the future. For now, I just want to use the tools I use every day at work and get the prototype up and running... in an approximation of efficiency at least. The focus is on rapid iteration and experimentation, ensuring that the core concepts and architecture of the Materia Stack are solid before optimizing for performance or exploring alternative languages.

## Tests

Run `bun install --frozen-lockfile` and `bun test`. Pull requests run the same tests in GitHub Actions. The CLI tests mock Docker, so Docker Compose is not required for testing. Bun handles testing so no external dependencies are needed! :3

## AI Disclosure

I'm not using AI to generate code or documentation but AI services like Ollama are included in my catalog as tools that are fully optional. I sometimes use it for commit review but then fix shit myself. If you really have to use AI, open-weight local models and tooling are at least a little more ethical than feeding data centers so I'd recommend those over cloud-based services. This is not a moral diatribe, I have plenty of thoughts on the subject, but rather an assertion that I'm using this project to learn home labbing and using AI to code would be detrimental to that learning process. I do use AI for certain tasks like research, debugging, brainstorming, and automating repetitive tasks, but the core development and experimentation are driven by my own efforts and learning. Not that I expect a ton of traction on this, but I won't accept PRs that you don't understand or can't explain.

"Developer who uses tools is a wise thinker. Developer who gives up thinking is a tool" - Codefucius

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details. Attribution is appreciated just to know I'm making something useful, but not required. Feel free to share your stack though if you give this a try :3
