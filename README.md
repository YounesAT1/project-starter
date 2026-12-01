# Project Starter

Next.js 16 App Router Project Starter, React 19, strict TypeScript, Tailwind CSS v4, and shadcn/ui. The homepage is a Server Component with a client-side theme toggle. The theme follows the system preference until a user selects light or dark mode.

## Getting started

Use Node.js 24 LTS and the pnpm version pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Next.js uses Turbopack for development and production builds.

## Verification

```sh
pnpm lint
pnpm typecheck
pnpm format:check
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

Vitest runs unit tests in Node. Playwright starts the production build on port 3100 for its Chromium tests.

## Run with Docker

With Docker running in Linux container mode, build and start the production image from the project directory.

```sh
docker build -t project-starter .
docker run --rm -p 127.0.0.1:3000:3000 project-starter
```

Open [http://localhost:3000](http://localhost:3000). The image runs the Next.js standalone server as a non-root user.

## GitHub Actions CI/CD

When this project is pushed to a GitHub repository with Actions enabled, CI runs on branch pushes, pull requests, and manual runs. It checks lint, types, formatting, and unit tests, then runs the Chromium tests against the production Docker image.

After a successful push to the repository's default branch, the workflow publishes the same tested image to GitHub Container Registry as `ghcr.io/owner/repository:sha-COMMIT_SHA`. It uses the built-in `GITHUB_TOKEN` with package write access in the publish job. The Actions run summary shows the full image tag. Private images require registry authentication to pull. [GitHub Container Registry documentation](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry)

The pipeline delivers the image to the registry. Deploying it requires a hosting target that can pull and run the image.

## Extending the starter

- Add routes in `src/app` and keep interactive client components close to where they are used.
- Add shadcn/ui components with `pnpm exec shadcn add <component>`. Theme tokens live in `src/app/globals.css`.
- Mount `QueryProvider` from `@/components/query-provider` around features that use TanStack Query.
- For client forms, use `useForm` from React Hook Form with `zodResolver(schema)` from `@hookform/resolvers/zod`.
- Zustand is installed for features that need shared client state.
