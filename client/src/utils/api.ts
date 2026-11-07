import type { Person } from "../types/types";
import type { CardData } from "../types/types";
import type { ApiOptions, UserFormData } from "../types/types";

export default class Api {
    private baseUrl: string
    private headers: {
        [key: string]: string;
    }

    constructor(options: ApiOptions) {
        this.baseUrl = options.baseUrl
        this.headers = options.headers
    }

    private getHeaders(): { [key: string]: string } {
        const token = typeof localStorage !== "undefined"
            ? localStorage.getItem("auth-token")
            : null

        return {
            ...this.headers,
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        }
    }



    private async checkResponse<T>(res: Response): Promise<T> {
        const response = await res.json()
        if (!res.ok) {
            throw new Error(response.message || `Error: ${res.status}`)
        }

        return (response && typeof response === "object" && "data" in response
            ? response.data
            : response) as T
    
    }

    async getUserInfo(): Promise<Person>{
        const res: Response =  await fetch(`${this.baseUrl}/users/me`, { headers: this.getHeaders()})
        return this.checkResponse<Person>(res)
    }



    async getInitialCards(): Promise<CardData[]>{
        const res: Response =  await fetch(`${this.baseUrl}/cards`, {headers: this.getHeaders()})
        return this.checkResponse<CardData[]>(res)

    }

    async editUserInfo(data: UserFormData): Promise<Person> {
        const res: Response  = await fetch(`${this.baseUrl}/users/me`,{
            method: "PATCH",
            headers: this.getHeaders(),
            body: JSON.stringify({
                name: data.name,
                about: data.about
            })
        })

        return this.checkResponse<Person>(res)
    }

    async addCard(data: CardData): Promise<CardData>{
        const res: Response = await fetch(`${this.baseUrl}/cards`, {
            method: "POST",
            headers: this.getHeaders(),
            body: JSON.stringify({
                name: data.name,
                link: data.link
            })
        } )

        return this.checkResponse<CardData>(res)
    }

    async deleteCard(cardId: string): Promise<void> {
        const res: Response = await fetch(`${this.baseUrl}/cards/${cardId}`,{
            method: "DELETE",
            headers: this.getHeaders(),
        })

        return this.checkResponse<void>(res)
    }

    async changeLikeCardStatus(cardId: string, isLiked: boolean): Promise<CardData> {
    if (isLiked) {
    const res: Response = await fetch(`${this.baseUrl}/cards/${cardId}/likes`, {
        method: "DELETE",
        headers: this.getHeaders()
    });
    return this.checkResponse<CardData>(res);
    } else {
    const res: Response = await fetch(`${this.baseUrl}/cards/${cardId}/likes`, {
        method: "PUT",
        headers: this.getHeaders()
    });
    return this.checkResponse<CardData >(res);
        }
    }

    async updateAvatar(data: { avatar: string }): Promise<Person> {
        const res: Response = await fetch(`${this.baseUrl}/users/me/avatar`, {
            method: "PATCH",
            headers: this.getHeaders(),
            body: JSON.stringify({
                avatar: data.avatar
            })
        })
        return this.checkResponse<Person>(res)
    }


}

export const api = new Api({
    baseUrl: import.meta.env.VITE_API_URL ?? "http://localhost:3001",
    headers: {
        "Content-Type": "application/json"
    }
});
