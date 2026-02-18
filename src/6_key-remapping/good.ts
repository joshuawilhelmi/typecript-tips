import { z, ZodType } from 'zod'

const configuration = {
    isActivated: z.boolean(),
    protocol: z.union([z.literal('http'), z.literal('https')]),
    host: z.string(),
    port: z.number(),
}

type InferConfig<T extends Record<string, ZodType>> = {
    [K in keyof T]: z.infer<T[K]>
}

type Configuration = InferConfig<typeof configuration>