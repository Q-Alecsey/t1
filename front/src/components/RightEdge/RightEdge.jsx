
import Input from '@components/Input/Input.jsx'
import Chat from '@components/Chat/Chat.jsx'
import Settings from '@components/Settings/Settings.jsx'

const RightEdge = () => { // правая сторона
    return (
        <section className="grid grid-rows-[4fr_1fr]">

            <div>
                <Settings></Settings>
                <Chat></Chat>
            </div>

            <Input></Input>
        </section>
    )
}

export default RightEdge;