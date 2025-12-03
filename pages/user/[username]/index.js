import { useRouter } from "next/router"
import { useEffect } from "react"

const useUser = () => ({ user: { name: "null" } })

const UsernamePage = () => {
    const router = useRouter()
    const user = useUser()

    useEffect(() => {
        if (user.user.name == null) {
            router.replace("/")
        }
    }, [router, user.user])

    return (
        <div>
            <div>This is a username page</div>
            <h2>user is: {router.query.username}</h2>
            <button
                //  onClick={(e)=>{router.push(`/settings/${router.query.username}`)}}
                onClick={(e) => {
                    router.push(
                        {
                            pathname: "/settings/[username]",
                            query: { username: router.query.username }
                        }
                    )
                }}
            >open settings page</button>
            <button onClick={(e)=>router.reload()}>reload</button>
        </div>
    )
}
export default UsernamePage