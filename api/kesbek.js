export default function handler(req, res) {
    const mebleg = req.query.mebleg || 100;
    const kesbekMeblegi = mebleg * 0.10; 
    res.status(200).json({
        mesaj: "ABB Bulud Sistemindən Cavab:",
        gonderilen_mebleg: `${mebleg} AZN`,
        qazanilan_kesbek: `${kesbekMeblegi} AZN`
    });
}
