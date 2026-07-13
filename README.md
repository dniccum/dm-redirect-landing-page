# Disciples Made Redirect App

A basic landing page application to serve as a redirect proxy to help redirect users if they are looking for the old application location.

[![Laravel Forge Site Deployment Status](https://img.shields.io/endpoint?url=https%3A%2F%2Fforge.laravel.com%2Fsite-badges%2F53964f48-34cc-48c7-95d6-f8449ca62c8b%3Fdate%3D1%26label%3D1&style=for-the-badge)](https://forge.laravel.com/servers/473113/sites/2419372)

[![Laravel Forge Site Deployment Status](https://img.shields.io/endpoint?url=https%3A%2F%2Fforge.laravel.com%2Fsite-badges%2Fa34bde5a-f7c6-4ce2-bed0-6a46e887c75c%3Fdate%3D1%26label%3D1&style=for-the-badge)](https://forge.laravel.com/servers/468226/sites/2419362)

## Project Setup

```sh
yarn install
```

### Compile and Hot-Reload for Development

```sh
yarn dev
```

### Type-Check, Compile and Minify for Production

```sh
yarn build 
```

This application does support environment-specific builds, which changes the environments variables that are included within the application.

To do so, append the target environment at the end of the build command:

```sh
yarn build --mode staging
```
