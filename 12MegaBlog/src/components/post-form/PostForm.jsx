import React, { useCallback } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Button, Input, Select, RTE } from "../index";
import appwriteService from "../../appwrite/config";

function PostForm( {post} ) {
  console.log("PostForm received post:", post);
const { register, handleSubmit, watch, setValue, control, getValues, reset } =
  useForm({
    defaultValues: {
      title: "",
      slug: "",
      content: "",
      status: "active",
    },
  });
React.useEffect(() => {
  if (post) {
    reset({
      title: post.title || "",
      slug: post.slug || "",
      content: post.content || "",
      status: post.status || "active",
    });
  }
}, [post, reset]);


  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);
 
  // console.log(state.auth.userData.$id)

  const submit = async (data) => {
    console.log("submit data", data);
     console.log("Final userId being sent:", userData?.userData?.$id)
    try {
      if (!userData) {
        alert("Login required");
        return;
      }

      // safe file extraction
      const fileInput = data.image?.[0] ?? null;
      const uploadedFile = fileInput
        ? await appwriteService.uploadFile(fileInput)
        : null;
      console.log("uploadedFile", uploadedFile);

      // build sanitized payload (do NOT spread ...data)
      const payload = {
        title: data.title,
        slug: data.slug,
        content: data.content,
        status: data.status,
        featuredImage: uploadedFile
          ? uploadedFile.$id
          : post?.featuredImage ?? null,
        userId:      userData?.userData?.$id
,
      };

      console.log("Payload being sent:", payload);

      if (post) {
        // update flow
        if (uploadedFile && post.featuredImage) {
          try {
            await appwriteService.deleteFile(post.featuredImage);
          } catch (err) {
            console.warn("deleteFile failed", err);
          }
        }
        const dbPost = await appwriteService.updatePost(post.$id, payload);
        console.log("updatePost response", dbPost);
        if (dbPost) navigate(`/post/${dbPost.$id}`);
      } else {
        // create flow (allow no image)
        const dbPost = await appwriteService.createPost(payload);
        console.log("createPost response", dbPost);
        if (dbPost) navigate(`/post/${ dbPost.$id}`);
      }
    } catch (error) {
      console.error("Post Submit Error:", error);
      alert(error.message || "Failed to submit post");
    }
  };

  const slugTransform = useCallback((value) => {
    if (value && typeof value === "string") {
      return value
        .trim()
        .toLowerCase()
        .replace(/[^a-zA-Z\d\s]+/g, "-")
        .replace(/\s+/g, "-");
    }
    return "";
  }, []);

  React.useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "title") {
        setValue("slug", slugTransform(value.title), { shouldValidate: true });
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [watch, slugTransform, setValue]);

  return (
    <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">
      <div className="w-2/3 px-2">
        <Input
          label="Title :"
          placeholder="Title"
          className="mb-4"
          {...register("title", { required: true })}
        />
        <Input
          label="Slug :"
          placeholder="Slug"
          className="mb-4"
          {...register("slug", { required: true })}
          onInput={(e) => {
            setValue("slug", slugTransform(e.currentTarget.value), {
              shouldValidate: true,
            });
          }}
        />
        <RTE
          label="Content :"
          name="content"
          control={control}
          defaultValue={getValues("content")}
        />
      </div>
      <div className="w-1/3 px-2">
        <Input
          label="Featured Image :"
          type="file"
          className="mb-4"
          accept="image/png, image/jpg, image/jpeg, image/gif"
          {...register("image", { required: !post })}
        />
        {post && (
          <div className="w-full mb-4">
            <img
              src={appwriteService.getFilePreview(post.featuredImage)}
              alt={post.title}
              className="rounded-lg"
            />
          </div>
        )}
        <Select
          options={["active", "inactive"]}
          label="Status"
          className="mb-4 text-black-700"
          {...register("status", { required: true })}
        />
        <Button
          type="submit"
          bgColor={post ? "bg-green-500" : undefined}
          className="w-full"
        >
          {post ? "Update" : "Submit"}
        </Button>
      </div>
    </form>
  );
}

export default PostForm;
