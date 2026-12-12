import envPaths from "env-paths";

const envPathsResult = envPaths("mytool", { suffix: "" });

export const paths = {
    DB: envPathsResult.data,
    CACHE: envPathsResult.cache,
    CONFIG: envPathsResult.config,
    LOG: envPathsResult.log,
    TEMP: envPathsResult.temp,
}