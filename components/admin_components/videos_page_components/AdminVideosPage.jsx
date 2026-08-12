"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useSession } from "next-auth/react";
import filterPaginationData from "@lib/helpers/filterPaginationData";
import { getVideoThumbnail } from "@lib/helpers/videoHelpers";
import NoDataMessage from "@components/admin_components/NoDataMessage";
import Pagination from "@components/admin_components/Pagination";
import ConfirmDelDialog from "@components/admin_components/ConfirmDelDialog";

const emptyForm = {
  title: "",
  url: "",
  thumbnail: "",
  caption: "",
};

const AdminVideosPage = () => {
  const { data: session } = useSession();
  const max = 9;
  const [videos, setVideos] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const confirmDelModalId = "confirm-delete-video-modal";

  const fetchVideos = async ({ page = 1 } = {}) => {
    setVideos(null);
    let formatedData;

    try {
      const { data } = await axios.post("/api/videos/list", {
        page,
        max,
      });

      formatedData = await filterPaginationData({
        state: videos,
        data: data.data,
        page,
        max,
        countRoute: "/api/videos/count",
        data_to_send: {},
      });
    } catch {
      toast.error("Could not load videos");
      formatedData = { results: [], page: 1, totalPages: 1 };
    }

    setVideos(formatedData);
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddVideo = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.url.trim()) {
      return toast.error("Title and video URL are required");
    }

    setSaving(true);
    try {
      const { data } = await axios.post("/api/videos/add", form);
      toast.success(data.message || "Video added");
      setForm(emptyForm);
      fetchVideos({ page: 1 });
    } catch (error) {
      toast.error(error?.response?.data?.message || "Could not add video");
    } finally {
      setSaving(false);
    }
  };

  const openDeleteModal = (id) => {
    setDeletingId(id);
    document.getElementById(confirmDelModalId)?.showModal();
  };

  const handleDeleteVideo = async () => {
    if (!deletingId) return;

    try {
      const { data } = await axios.post("/api/videos/remove", {
        video_id: deletingId,
      });
      toast.success(data.message || "Video deleted");
      document.getElementById(confirmDelModalId)?.close();
      setDeletingId(null);
      fetchVideos({ page: videos?.page || 1 });
    } catch (error) {
      toast.error(error?.response?.data?.message || "Could not delete video");
    }
  };

  return (
    <div className="flex h-full w-full flex-col gap-8 overflow-y-scroll px-[3vw] py-10 tab-m:px-[5vw]">
      <form
        onSubmit={handleAddVideo}
        className="rounded-2xl border border-slate-200 bg-white p-6"
      >
        <h2 className="text-lg font-semibold text-[#0f3d2e]">Add Video</h2>
        <p className="mt-1 text-sm text-slate-500">
          Paste a YouTube or direct video link. Thumbnail is optional — YouTube
          thumbnails are generated automatically when possible.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-4 phone:grid-cols-1">
          <div className="form-field-div">
            <label className="form-label">Title</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              className="input-box px-3 py-2"
              placeholder="Video title"
              required
            />
          </div>

          <div className="form-field-div">
            <label className="form-label">Video URL</label>
            <input
              name="url"
              value={form.url}
              onChange={handleChange}
              className="input-box px-3 py-2"
              placeholder="https://www.youtube.com/watch?v=..."
              required
            />
          </div>

          <div className="form-field-div">
            <label className="form-label">Thumbnail URL (optional)</label>
            <input
              name="thumbnail"
              value={form.thumbnail}
              onChange={handleChange}
              className="input-box px-3 py-2"
              placeholder="https://..."
            />
          </div>

          <div className="form-field-div">
            <label className="form-label">Caption (optional)</label>
            <input
              name="caption"
              value={form.caption}
              onChange={handleChange}
              className="input-box px-3 py-2"
              placeholder="Short description"
              maxLength={200}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="bttn-primary mt-6 disabled:opacity-60"
        >
          {saving ? "Saving..." : "Add Video"}
        </button>
      </form>

      <section>
        <h2 className="mb-5 text-lg font-semibold text-[#0f3d2e]">
          Published Videos
        </h2>

        {!videos ? (
          <div className="grid grid-cols-auto-fill-280 gap-5">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="aspect-[13/8] animate-pulse rounded-xl bg-slate-200"
              />
            ))}
          </div>
        ) : videos.results?.length ? (
          <>
            <div className="grid grid-cols-auto-fill-280 gap-5">
              {videos.results.map((video) => {
                const thumb = getVideoThumbnail(video.url, video.thumbnail);
                return (
                  <article
                    key={video._id}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                  >
                    <div className="relative aspect-[13/8] bg-slate-100">
                      {thumb ? (
                        <img
                          src={thumb}
                          alt={video.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-slate-400">
                          <i className="fi fi-rr-play text-3xl" />
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="line-clamp-2 text-sm font-semibold text-[#0f3d2e]">
                        {video.title}
                      </h3>
                      {video.caption && (
                        <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                          {video.caption}
                        </p>
                      )}
                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 block truncate text-xs text-primary"
                      >
                        {video.url}
                      </a>
                      {session?.user?.user_type === "admin" && (
                        <button
                          type="button"
                          onClick={() => openDeleteModal(video._id)}
                          className="bttn-red mt-4 text-xs"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-8 flex justify-center">
              <Pagination
                state={videos}
                fetchData={fetchVideos}
                dataToSend={{}}
                max={max}
              />
            </div>
          </>
        ) : (
          <NoDataMessage message="No videos yet" />
        )}
      </section>

      <ConfirmDelDialog
        id_name={confirmDelModalId}
        warningText="This will permanently remove the video from the Media page."
        delfunc={handleDeleteVideo}
      />
    </div>
  );
};

export default AdminVideosPage;
