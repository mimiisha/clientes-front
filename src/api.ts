const API_BASE_URL = "https://localhost:7037/api/Clientes"

export interface User {
  id: number
  nome: string
  idade: number
  email: string
}

export interface CreateUserDto {
  nome: string
  idade: number
  email: string
}

export interface ApiResponse<T> {
  success: boolean
  message: string
  data?: T
}

export async function getUsers(): Promise<User[]> {
  try {
    const response = await fetch(API_BASE_URL, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      throw new Error(`Erro ao buscar usuários: ${response.statusText}`)
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error("Erro ao buscar usuários:", error)
    throw error
  }
}

/**
 * Cria um novo usuário na API
 */
export async function createUser(userData: CreateUserDto): Promise<ApiResponse<User>> {
  try {
    const response = await fetch(`${API_BASE_URL}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => null)
      throw new Error(errorData?.message || `Erro ao criar usuário: ${response.statusText}`)
    }

    const data = await response.json()
    return {
      success: true,
      message: `Usuário ${userData.nome} cadastrado com sucesso!`,
      data,
    }
  } catch (error) {
    console.error("Erro ao criar usuário:", error)
    return {
      success: false,
      message: error instanceof Error ? error.message : "Erro ao processar dados",
    }
  }
}

/**
 * Deleta um usuário da API
 */
export async function deleteUser(id: number): Promise<ApiResponse<void>> {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => null)
      throw new Error(errorData?.message || `Erro ao deletar usuário: ${response.statusText}`)
    }

    return {
      success: true,
      message: "Usuário deletado com sucesso!",
    }
  } catch (error) {
    console.error("Erro ao deletar usuário:", error)
    return {
      success: false,
      message: error instanceof Error ? error.message : "Erro ao deletar usuário",
    }
  }
}

/**
 * Busca um usuário específico por ID
 */
export async function getUserById(id: number): Promise<User | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      return null
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error("Erro ao buscar usuário:", error)
    return null
  }
}
