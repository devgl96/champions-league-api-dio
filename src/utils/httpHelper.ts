import { HttpResponseProps } from "../models/httpResponseModel"


export async function ok(data: any): Promise<HttpResponseProps> {
    return ({
        statusCode: 200,
        body: data,
    })
};

export async function noContent(): Promise<HttpResponseProps> {
    return ({
        statusCode: 204,
        body: null,
    })
}

export async function badRequest(): Promise<HttpResponseProps> {
    return (
        {
            statusCode: 400,
            body: null
        }
    )
}

export async function created(): Promise<HttpResponseProps> {
    return (
        {
            statusCode: 201, 
            body: {
                message: "Created!"
            }
        }
    )
}

export async function notFound(): Promise<HttpResponseProps> {
    return (
        {
            statusCode: 404,
            body: {
                message: "Not found!"
            }
        }
    )
}