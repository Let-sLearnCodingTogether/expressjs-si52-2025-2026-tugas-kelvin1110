import infoModel from "../models/infoModel.js"

export const listMading = async (req,res) => {
    try {
        const data = await infoModel.find({})

        res.status(200).json({
            message : "judul pengumuman",
            data : data
        })
    } catch (error) {
        res.status(500).json({
            message: error,
            data : null
        })
    }
}

export const createMading = async (req,res) => {
    try {
        const request = req.body

        const response = await infoModel.create({
            Title : request.Title,
            Content : request.Content,
            Author : request.Author
        })

        res.status(201).json({
            message : "Data pencarian  berhasil dibuat",
            data : response
        })
        
    } catch (error) {
        res.status(500).json({
            message : error,
            data : null
        })
    }
}

export const updateMading = async (req,res) => {
    try {
        const id = req.params?.id
        const request = req.body

        if(!id){
            return res.status(500).json({
                message: "Id wajib di isi",
                data : null
            })
        }

         const response = await infoModel.findByIdAndUpdate(id, {
            Title : request.Title,
            Author : request.Author
         })

        if(!response){
            return res.status(500).json({
               message : "Data pencarian  gagal diupdate",
                data : null
            })
        }

        return res.status(200).json({
            message : "Data pencarian berhasil diupdate"
        })

    } catch (error) {
        res.status(500).json({
            message : error,
            data : null
        })
    }
}

export const deleteMading = async (req,res) => {
    try {
        const id = req.params.id

        if(!id){
            return res.status(500).json({
                message: "Id wajib diisi",
                data : null
            })
        }

        const response = await infoModel.findByIdAndDelete(id)

        if(response){
            return res.status(200).json({
                message: "Data pencarian  berhasil dihapus",
                data : null
            })
        }

        return res.status(404).json({
                message: "Data pencarian tidak ditemukan",
                data : null
            })

    } catch (error) {
        res.status(500).json({
            message: error,
            data : null
        })
    }
}