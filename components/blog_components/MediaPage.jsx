"use client";

import BlogCard from "@components/blog_components/BlogCard";
import GalleryModal from "@components/GalleryModal";
import NoDataMessage from "@components/admin_components/NoDataMessage";
import {
  getEmbedUrl,
  getVideoThumbnail,
} from "@lib/helpers/videoHelpers";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const SectionHeader = ({ title, subtitle }) => (
  <div className="mb-8 phone:mb-6">
    <h2 className="section-header text-[#0f3d2e]">{title}</h2>
    <div className="mt-4 h-1 w-16 bg-secondary" />
    {subtitle && (
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
        {subtitle}
      </p>
    )}
  </div>
);

const MediaCarousel = ({
  children,
  prevClass,
  nextClass,
  breakpoints = {
    0: { slidesPerView: 1.15, spaceBetween: 14 },
    640: { slidesPerView: 1.6, spaceBetween: 16 },
    900: { slidesPerView: 2.4, spaceBetween: 18 },
    1200: { slidesPerView: 3.2, spaceBetween: 20 },
  },
}) => (
  <div className="relative">
    <Swiper
      modules={[Navigation, Pagination]}
      navigation={{
        prevEl: `.${prevClass}`,
        nextEl: `.${nextClass}`,
      }}
      pagination={{ clickable: true }}
      breakpoints={breakpoints}
      className="media-carousel pb-12"
    >
      {children}
    </Swiper>

    <button
      type="button"
      aria-label="Previous"
      className={`${prevClass} absolute left-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0f3d2e] shadow-md transition hover:bg-[#0f3d2e] hover:text-white phone:h-9 phone:w-9`}
    >
      <i className="fi fi-rr-angle-small-left" />
    </button>
    <button
      type="button"
      aria-label="Next"
      className={`${nextClass} absolute right-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0f3d2e] shadow-md transition hover:bg-[#0f3d2e] hover:text-white phone:h-9 phone:w-9`}
    >
      <i className="fi fi-rr-angle-small-right" />
    </button>
  </div>
);

const MediaPage = ({ blogs = [] }) => {
  const [images, setImages] = useState(null);
  const [videos, setVideos] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);
  const galleryModalIdName = "media-gallery-modal";
  const videoModalIdName = "media-video-modal";

  const openModal = (index) => {
    setCurrentIndex(index);
    document.getElementById(galleryModalIdName)?.showModal();
  };

  const openVideo = (video) => {
    setActiveVideo(video);
    document.getElementById(videoModalIdName)?.showModal();
  };

  const closeVideo = () => {
    document.getElementById(videoModalIdName)?.close();
    setActiveVideo(null);
  };

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await axios.post("/api/images/list", {
          page: 1,
          max: 12,
        });
        setImages(res.data.data || []);
      } catch {
        setImages([]);
      }
    };

    const fetchVideos = async () => {
      try {
        const res = await axios.post("/api/videos/list", {
          page: 1,
          max: 12,
        });
        setVideos(res.data.data || []);
      } catch {
        setVideos([]);
      }
    };

    fetchImages();
    fetchVideos();
  }, []);

  return (
    <section className="flex flex-col gap-16 px-[7vw] pb-16 pt-28 phone:gap-12 phone:px-[5vw] phone:pb-12 phone:pt-24">
      <section id="media-blogs" className="mt-10 scroll-mt-28">
        <SectionHeader
          title="Blogs"
          subtitle="Latest articles and company updates from Cardinal Torch."
        />
        {blogs.length ? (
          <MediaCarousel prevClass="blogs-prev" nextClass="blogs-next">
            {blogs.map((blog) => (
              <SwiperSlide key={blog.blog_id} className="h-auto">
                <div className="h-full px-1 pb-2">
                  <BlogCard
                    blog_id={blog.blog_id}
                    banner={blog.banner}
                    title={blog.title}
                    desc={blog.desc}
                    date={blog.publishedAt}
                    tags={blog.tags}
                    author={blog.author}
                  />
                </div>
              </SwiperSlide>
            ))}
          </MediaCarousel>
        ) : (
          <NoDataMessage message="No blog posts available yet." />
        )}
      </section>

      <section id="media-videos" className="scroll-mt-28">
        <SectionHeader
          title="Videos"
          subtitle="Watch highlights from our operations, programmes, and partnerships."
        />
        {videos === null ? (
          <div className="grid grid-cols-3 gap-4 phone:grid-cols-1">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-52 animate-pulse rounded-xl bg-slate-200"
              />
            ))}
          </div>
        ) : videos.length ? (
          <MediaCarousel prevClass="videos-prev" nextClass="videos-next">
            {videos.map((video) => {
              const thumb = getVideoThumbnail(video.url, video.thumbnail);
              return (
                <SwiperSlide key={video._id} className="h-auto">
                  <button
                    type="button"
                    onClick={() => openVideo(video)}
                    className="h-full w-full overflow-hidden rounded-xl border border-slate-200 bg-white text-left"
                  >
                    <div className="relative h-52 w-full bg-slate-100">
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
                      <div className="absolute inset-0 bg-black/35" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-[#0f3d2e]">
                          <i className="fi fi-rr-play text-xl" />
                        </span>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="text-base font-semibold text-[#0f3d2e]">
                        {video.title}
                      </h3>
                      {video.caption && (
                        <p className="mt-2 text-sm text-slate-600">
                          {video.caption}
                        </p>
                      )}
                    </div>
                  </button>
                </SwiperSlide>
              );
            })}
          </MediaCarousel>
        ) : (
          <NoDataMessage message="No videos available yet." />
        )}
      </section>

      <section id="media-pictures" className="scroll-mt-28">
        <SectionHeader
          title="Pictures"
          subtitle="A glimpse into our operations, partnerships, and communities."
        />
        {images === null ? (
          <div className="grid grid-cols-3 gap-4 phone:grid-cols-1">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="aspect-[4/3] animate-pulse rounded-xl bg-slate-200"
              />
            ))}
          </div>
        ) : images.length ? (
          <>
            <MediaCarousel
              prevClass="pictures-prev"
              nextClass="pictures-next"
              breakpoints={{
                0: { slidesPerView: 1.2, spaceBetween: 12 },
                640: { slidesPerView: 2.1, spaceBetween: 14 },
                1024: { slidesPerView: 3.2, spaceBetween: 16 },
              }}
            >
              {images.map((image, index) => (
                <SwiperSlide key={image._id || index}>
                  <button
                    type="button"
                    onClick={() => openModal(index)}
                    className="relative block aspect-[4/3] w-full overflow-hidden rounded-xl"
                  >
                    <Image
                      src={image.image}
                      alt="Cardinal Torch gallery"
                      fill
                      className="object-cover transition duration-300 hover:scale-105"
                    />
                  </button>
                </SwiperSlide>
              ))}
            </MediaCarousel>

            <div className="mt-6">
              <Link
                href="/about-us/gallery"
                className="inline-flex items-center gap-2 rounded-full border border-[#0f3d2e] px-5 py-2.5 text-sm font-semibold text-[#0f3d2e] transition hover:bg-[#0f3d2e] hover:text-white"
              >
                Open Full Gallery
                <i className="fi fi-rr-arrow-small-right" />
              </Link>
            </div>

            <GalleryModal
              id={galleryModalIdName}
              images={images}
              currentIndex={currentIndex}
              setCurrentIndex={setCurrentIndex}
            />
          </>
        ) : (
          <NoDataMessage message="No pictures available yet." />
        )}
      </section>

      <dialog
        id={videoModalIdName}
        className="mx-auto my-auto w-[min(900px,92vw)] rounded-xl bg-white p-0 text-sm"
        onClose={() => setActiveVideo(null)}
      >
        {activeVideo && (
          <div className="overflow-hidden rounded-xl">
            <div className="flex items-center justify-between border-b px-4 py-3">
              <h3 className="line-clamp-1 pr-4 font-semibold text-[#0f3d2e]">
                {activeVideo.title}
              </h3>
              <button
                type="button"
                onClick={closeVideo}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100"
              >
                <i className="fi fi-rr-cross text-sm" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src={getEmbedUrl(activeVideo.url)}
                title={activeVideo.title}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            {activeVideo.caption && (
              <p className="px-4 py-3 text-slate-600">{activeVideo.caption}</p>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
};

export default MediaPage;
