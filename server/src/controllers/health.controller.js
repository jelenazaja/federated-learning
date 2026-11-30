
const getHealth = (req, res) => {
    res.status(200).json({
        "status": "UP",
        "service": "federated-learning-server"
    })
}

export default getHealth;