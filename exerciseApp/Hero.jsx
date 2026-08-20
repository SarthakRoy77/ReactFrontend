function Hero({title, subtitle}) {
    if (typeof title !== 'string') {
        console.error("Input correct title (string)")
    }

    if (typeof subtitle !== 'string') {
        console.error("Input correct subtitle (string)")
    }

    return (
        <>
            <h1>{title}</h1>
            <h6>{subtitle}</h6>
        </>
    )
}

export default Hero;