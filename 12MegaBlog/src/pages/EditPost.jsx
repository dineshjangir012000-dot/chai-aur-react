import React, { useState, useEffect } from 'react'
import { Container, PostForm } from '../components'
import appwriteService from "../appwrite/config"
import { useParams, useNavigate } from 'react-router-dom'

function EditPost() {

    const [post, setPost] = useState(null)
    const { slug } = useParams()
    const navigate = useNavigate()

    console.log("EditPost slug:", slug)

    useEffect(() => {
        console.log("✅ useEffect triggered with slug:", slug)

        if (!slug) return;

        const fetchPost = async () => {
            try {
                const post = await appwriteService.getPost(slug)
                console.log("✅ Fetched post for editing:", post)

                if (post) {
                    setPost(post)
                } else {
                    navigate("/")
                }
            } catch (error) {
                console.log("❌ Error fetching post:", error)
            }
        }

        fetchPost()
    }, [slug, navigate])
   console.log("EditPost post state:", post)
    return post ? (
    <div className='py-8'>
        <Container>
            <PostForm post={post} />
        </Container>
    </div>
  ) : null
}

export default EditPost;
