import { useNavigate } from 'react-router';
import axios from "axios";
import {useEffect, useState} from "react";

function HomePage() {
  const navigate = useNavigate();
  const [role, setRole] = useState('')

    const [file, setFile] = useState(null);
    const [fileName, setFileName] = useState(null);

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleUpload = async () => {
        if (!file) return alert("Please select a file first");

        const formData = new FormData();
        formData.append("image", file);

        try {
            const res = await axios.post("http://localhost:3000/api/upload", formData, {
                withCredentials: true,
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            });
            console.log("Upload success:", res.data);
        } catch (err) {
            console.error("Upload error:", err.response?.data || err.message);
        }
    };

  function goToLoginPage() {
    navigate('/');
  }

  function downloadFile(fileName) {
      window.location.href = `http://localhost:3000/api/download?filename=${fileName}`
  }


    useEffect(() => {
        axios.get(`http://localhost:3000/auth/profile`, { withCredentials: true })
            .then(res => setRole(res.data.user.role))
            .catch(err => {
                console.error(err.response?.data || err.message)
            })
    }, []);

  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center bg-slate-50">
      <div className="text-3xl font-bold text-slate-500 text-center">Welcome to this generic app!</div>
        {role === "admin" && (
            <div className="bg-gray-200 h-24 flex flex-col">
                <label htmlFor="file">File Upload</label>
                <input type="file" onChange={handleFileChange}/>
                <button onClick={handleUpload}>Upload</button>
            </div>
        )}
        {(role === "admin" || role === "student") && (
            <div className="bg-gray-200 h-24 flex flex-col">
                <label htmlFor="file">File Download</label>
                <input type="text" placeholder="enter file name here" onChange={(e) => setFileName(e.target.value)}/>
                <button onClick={() => downloadFile(fileName)}>Upload</button>
            </div>
        )}
    </div>
  );
}

export default HomePage;