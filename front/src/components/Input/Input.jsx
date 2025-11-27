
import styles from './Input.module.scss';

const Input = () => {

    return (
        <div className="relative">
            <button className={`absolute top-[38px] right-13 ${styles.button}`}>
                <svg id="svg" fill="#00008f" stroke="#354a96" width="36px" height="36px" version="1.1" viewBox="143 143 514 514" xmlns="http://www.w3.org/2000/svg" transform="rotate(90)" stroke-width="0">
                    <g id="IconSvg_bgCarrier" stroke-width="0"></g>
                    <g id="IconSvg_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" stroke="#CCCCCC" stroke-width="0">
                        <g xmlns="http://www.w3.org/2000/svg">
                            <path d="m401.78 281.13c-0.94531-0.94531-2.6211-0.94531-3.5625 0l-79.246 79.246c-0.71875 0.71875-0.9375 1.8047-0.54297 2.7461 0.38672 0.94141 1.3086 1.5586 2.3281 1.5586h48.16v152.4c0 1.3945 1.1289 2.5195 2.5195 2.5195h57.133c1.3945 0 2.5195-1.125 2.5195-2.5195l-0.007813-152.41h48.164c1.0195 0 1.9414-0.61328 2.3281-1.5586 0.39453-0.94141 0.17578-2.0234-0.54297-2.7461z"></path>
                            <path d="m400 150.61c-137.51 0-249.39 111.88-249.39 249.39s111.88 249.39 249.39 249.39c137.52 0 249.39-111.88 249.39-249.39-0.003907-137.51-111.88-249.39-249.39-249.39zm0 448.39c-109.73 0-199-89.273-199-199-0.003906-109.73 89.273-199.01 199-199.01 109.73 0 199 89.277 199 199.01 0 109.73-89.277 199-199 199z"></path>
                        </g>
            
                    </g>
                    <g id="IconSvg_iconCarrier">
                        <g xmlns="http://www.w3.org/2000/svg">
                            <path d="m401.78 281.13c-0.94531-0.94531-2.6211-0.94531-3.5625 0l-79.246 79.246c-0.71875 0.71875-0.9375 1.8047-0.54297 2.7461 0.38672 0.94141 1.3086 1.5586 2.3281 1.5586h48.16v152.4c0 1.3945 1.1289 2.5195 2.5195 2.5195h57.133c1.3945 0 2.5195-1.125 2.5195-2.5195l-0.007813-152.41h48.164c1.0195 0 1.9414-0.61328 2.3281-1.5586 0.39453-0.94141 0.17578-2.0234-0.54297-2.7461z"></path>
                            <path d="m400 150.61c-137.51 0-249.39 111.88-249.39 249.39s111.88 249.39 249.39 249.39c137.52 0 249.39-111.88 249.39-249.39-0.003907-137.51-111.88-249.39-249.39-249.39zm0 448.39c-109.73 0-199-89.273-199-199-0.003906-109.73 89.273-199.01 199-199.01 109.73 0 199 89.277 199 199.01 0 109.73-89.277 199-199 199z"></path>
                        </g>
            
                    </g>
                </svg>
            </button>

            <textarea autoComplete="off" placeholder="Enter your code" wrap="hard"
                      className="block mx-auto mt-5 w-[95%] h-[50%] pl-5 pr-20 py-5 rounded-4xl shadow-lg bg-blue-300 font-medium resize-none focus:border-1 focus:border-solid focus:border-blue-500 outline-none"></textarea>
        </div>
    )
}

export default Input;