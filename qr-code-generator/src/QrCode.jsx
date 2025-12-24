import { useState } from "react"



const QrCode = () => {

  const [img,setImg] = useState("")
  const [loading,setLoading] = useState(false)
  const [qrData,setQrData] = useState("generator")
  const [qrSize,setQrSize] = useState("150")

async function generateQR(){
  setLoading(true)
  try{
    const url=`https://api.qrserver.com/v1/create-qr-code/?size=${qrSize}x${qrSize}&data=${encodeURIComponent(qrData)}`
    setImg(url)
  }catch(error){
    console.error("Error generating QR code",error)
  }finally{
    setLoading(false)
  }
  
}


function downloadQr(){
    fetch(img)
    .then((response)=>response.blob())
    .then((blob) => {
      const link = document.createElement("a")
      link.href = URL.createObjectURL(blob)
      link.download="qrcode.png"
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }).catch((error) => {
      console.error("Error downloading QR code",error)
    })
}

  return (
    <div className="app-container">
      <h1>QR CODE GENERATOR</h1>

      {loading && <p>please wait...</p>}

      {img && <img src={img} alt="" className="qr-code-image" />}

      <label htmlFor="dataInput" className="input-label">
        Data for QR code:
      </label>
      <input type="text"value={qrData} id="dataInput" placeholder="Enter data for QR code" onChange={(e)=>setQrData(e.target.value)}/>

      <label htmlFor="sizeInput" className="input-label">
        Image size (e.g.,150):
      </label>
      <input type="text" value = {qrSize} id="sizeInput" placeholder="Enter image size"  onChange={(e)=>setQrSize(e.target.value)}/>

      <div className="button-container">
        <button className="generate-button" disabled={loading} onClick={generateQR}>Generate QR code</button>
        <button className="download-button" onClick={downloadQr}>Download QR code</button>
      </div>
    </div>
  )

}

export default QrCode
