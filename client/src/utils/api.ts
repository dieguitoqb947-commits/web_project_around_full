import type { UserData } from "../types/types";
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



    private async checkResponse<T>(res: Response): Promise<T> {
        const response = await res.json()
        if (!res.ok) {
            throw new Error(response.message || `Error: ${res.status}`)
        }

        return (response && typeof response === "object" && "data" in response
            ? response.data
            : response) as T
    
    }

    async getUserInfo(): Promise<UserData>{
        const res: Response =  await fetch(`${this.baseUrl}/users/me`, { headers: this.headers})
        return this.checkResponse<UserData>(res)
    }



    async getInitialCards(): Promise<CardData[]>{
        const res: Response =  await fetch(`${this.baseUrl}/cards`, {headers: this.headers})
        return this.checkResponse<CardData[]>(res)

    }

    async editUserInfo(data: UserFormData): Promise<UserData> {
        const res: Response  = await fetch(`${this.baseUrl}/users/me`,{
            method: "PATCH",
            headers: this.headers,
            body: JSON.stringify({
                name: data.name,
                about: data.about
            })
        })

        return this.checkResponse<UserData>(res)
    }

    async addCard(data: CardData): Promise<CardData>{
        const res: Response = await fetch(`${this.baseUrl}/cards`, {
            method: "POST",
            headers: this.headers,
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
            headers: this.headers,
        })

        return this.checkResponse<void>(res)
    }

    async changeLikeCardStatus(cardId: string, isLiked: boolean): Promise<CardData> {
    if (isLiked) {
    const res: Response = await fetch(`${this.baseUrl}/cards/${cardId}/likes`, {
        method: "DELETE",
        headers: this.headers
    });
    return this.checkResponse<CardData>(res);
    } else {
    const res: Response = await fetch(`${this.baseUrl}/cards/${cardId}/likes`, {
        method: "PUT",
        headers: this.headers
    });
    return this.checkResponse<CardData >(res);
        }
    }

    async updateAvatar(data: { avatar: string }): Promise<UserData> {
        const res: Response = await fetch(`${this.baseUrl}/users/me/avatar`, {
            method: "PATCH",
            headers: this.headers,
            body: JSON.stringify({
                avatar: data.avatar
            })
        })
        return this.checkResponse<UserData>(res)
    }


}

export const api = new Api({
    baseUrl: "http://localhost:3001",
    headers: {
        "Content-Type": "application/json"
    }
});
