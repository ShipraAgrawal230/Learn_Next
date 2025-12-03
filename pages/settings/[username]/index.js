import { useRouter } from "next/router"

const SettingsPage = () => {
    const {query}=useRouter()
    return (
        <div>This is a Settings page of {query.username}</div>
    )
}
export default SettingsPage