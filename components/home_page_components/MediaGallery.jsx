import { assets } from "@assets/assets";
import NoDataMessage from "@components/admin_components/NoDataMessage";
import connectDB from "@lib/config/db";
import blogModel from "@lib/models/blogModel";
import Link from "next/link";

const MediaCard = ({ blog }) => {
  const blogId = blog?.blog_id || blog?._id;
  const firstName = blog?.author?.personal_info?.first_name ?? "Cardinal";
  const lastName = blog?.author?.personal_info?.last_name ?? "Torch";
  const profileImg =
    blog?.author?.personal_info?.profile_img ?? assets.default_profile_img;
  const authorName = `${firstName} ${lastName}`;
  const bannerSrc = blog?.banner || assets.page404_image;
  const date = new Date(blog?.publishedAt ?? Date.now()).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article className="flex h-full flex-col transition duration-300 hover:-translate-y-1">
      <Link href={blogId ? `/blogs/${blogId}` : "/blogs"} className="group flex h-full flex-col">
        <div className="overflow-hidden border border-gray-200 bg-white p-1">
          <div className="relative aspect-[16/10] overflow-hidden">
            <img
              src={bannerSrc}
              alt={blog.title || "Media post"}
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
          </div>
        </div>

        <h3 className="mt-4 font-serif text-lg font-bold leading-snug text-[#0f3d2e] line-clamp-2 capitalize">
          {blog.title || "Untitled post"}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-6 text-slate-700 line-clamp-4">
          {blog.desc || "Read the latest update from Cardinal Torch."}
        </p>

        <div className="mt-5 flex items-center gap-2 text-xs text-slate-800">
          <span className="h-2.5 w-2.5 shrink-0 bg-slate-900" aria-hidden />
          <span className="whitespace-nowrap">{date}</span>
          <img
            src={profileImg}
            alt={authorName}
            className="ml-1 h-6 w-6 shrink-0 rounded-full object-cover"
          />
          <span className="truncate capitalize">{authorName}</span>
        </div>
      </Link>
    </article>
  );
};

const MediaGallery = async () => {
  let blogs = [];
  try {
    await connectDB();
    blogs = await blogModel
      .find({ draft: false })
      .populate(
        "author",
        "personal_info.first_name personal_info.last_name personal_info.profile_img _id"
      )
      .sort({ publishedAt: -1 })
      .limit(4)
      .lean();
  } catch {
    blogs = [];
  }

  const safeBlogs = blogs.filter((blog) => blog?.blog_id || blog?._id);

  return (
    <section className="relative w-full bg-white px-[10vw] py-10 phone:px-[5vw] phone:py-8">
      <div className="mb-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="page-header-title text-[#0f3d2e]">
              Media & Gallery
            </h2>
            <div className="mt-4 flex items-center gap-0">
              <div className="h-1 w-44 origin-left bg-[#0f3d2e] phone:w-32" />
              <div className="h-px flex-1 bg-slate-900" />
            </div>
          </div>

          <Link
            href="/blogs"
            className="text-sm font-semibold text-[#0f3d2e] underline-offset-4 hover:underline"
          >
            View all
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-8 tab:grid-cols-3 tab-m:grid-cols-2 phone:grid-cols-1 phone:gap-6">
        {!safeBlogs.length ? (
          <div className="col-span-4 tab:col-span-3 tab-m:col-span-2 phone:col-span-1">
            <NoDataMessage message="No media posts yet" />
          </div>
        ) : (
          safeBlogs.map((blog, index) => (
            <MediaCard key={blog.blog_id || blog._id || index} blog={blog} />
          ))
        )}
      </div>
    </section>
  );
};

export default MediaGallery;
