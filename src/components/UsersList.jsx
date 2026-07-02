import { useEffect } from "react"
import { useUserStore } from "../stores/userStore"
import { Card, Spin, Alert } from "antd"

const UsersList = () => {
    const { users, fetchUsers, isLoading, error } = useUserStore()

    useEffect(() => {
        fetchUsers()
    }, [])

    if (isLoading) {
        return <Spin size="large" />
    }

    if (error) {
        return <Alert message={error} type="error" />
    }

    return (
        <>
            {users.map((user) => (
                <Card
                    key={user.id}
                    title={user.name}
                    style={{ marginBottom: 16 }}
                >
                    <p>Email: {user.email}</p>
                    <p>Phone: {user.phone}</p>
                    <p>Website: {user.website}</p>
                    <p>Company: {user.company.name}</p>
                </Card>
            ))}
        </>
    )
}

export default UsersList