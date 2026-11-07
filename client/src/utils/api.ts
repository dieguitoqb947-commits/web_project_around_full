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
            const message = response.message || `Error: ${res.status}`;
            throw new Error(message);
        }

        return (response && typeof response === "object" && "data" in response
            ? response.data
            : response) as T

    }

    async getUserInfo(): Promise<Person>{
        const url = `${this.baseUrl.replace(/\/$/, '')}/users/me`;
        const res: Response =  await fetch(url, { headers: this.getHeaders()})
        return this.checkResponse<Person>(res)
    }



    async getInitialCards(): Promise<CardData[]>{
        const url = `${this.baseUrl.replace(/\/$/, '')}/cards`;
        const res: Response =  await fetch(url, {headers: this.getHeaders()})
        return this.checkResponse<CardData[]>(res)

    }

    async editUserInfo(data: UserFormData): Promise<Person> {
        const url = `${this.baseUrl.replace(/\/$/, '')}/users/me`;
        const res: Response  = await fetch(url,{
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
        const url = `${this.baseUrl.replace(/\/$/, '')}/cards`;
        const res: Response = await fetch(url, {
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
        const url = `${this.baseUrl.replace(/\/$/, '')}/cards/${cardId}`;
        const res: Response = await fetch(url,{
            method: "DELETE",
            headers: this.getHeaders(),
        })

        return this.checkResponse<void>(res)
    }

    async changeLikeCardStatus(cardId: string, isLiked: boolean): Promise<CardData> {
    const url = `${this.baseUrl.replace(/\/$/, '')}/cards/${cardId}/likes`;
    if (isLiked) {
    const res: Response = await fetch(url, {
        method: "DELETE",
        headers: this.getHeaders()
    });
    return this.checkResponse<CardData>(res);
    } else {
    const res: Response = await fetch(url, {
        method: "PUT",
        headers: this.getHeaders()
    });
    return this.checkResponse<CardData >(res);
        }
    }

    async updateAvatar(data: { avatar: string }): Promise<Person> {
        const url = `${this.baseUrl.replace(/\/$/, '')}/users/me/avatar`;
        const res: Response = await fetch(url, {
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
    baseUrl: import.meta.env.VITE_API_URL || "http://localhost:3001",
    headers: {
        "Content-Type": "application/json"
    }
});
