
import LeftEdge from '@components/leftEdge/leftEdge.jsx'
import RightEdge from '@components/RightEdge/RightEdge.jsx'

const Main = () => {

    return (
        <main className="bg-linear-to-br from-blue-500 to-[#d66b6b] h-full">
            <article className="container grid grid-cols-[1fr_3fr] h-full mt-5 py-2 gap-4 rounded-2xl bg-[#d1ebff]">
                <LeftEdge></LeftEdge>

                <RightEdge></RightEdge>

            </article>
        </main>
    )
}

export default Main;