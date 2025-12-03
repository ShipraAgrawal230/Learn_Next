import { useRouter } from "next/router"

const UsernamePage = () => {
    const {query}=useRouter()
    return (
        <div>
            <div>This is a username page</div>
            <h2>user is: {query.username}</h2>
        </div>
    )
}
export default UsernamePage