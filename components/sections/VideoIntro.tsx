/**
 * Intro video, click-to-play. preload="none" + poster means the ~190 MB file
 * on the WordPress CDN is never fetched unless the visitor presses play.
 * TODO: re-host this video on a proper video CDN (Mux/Bunny/compressed MP4)
 * before the old WordPress/Jetpack subscription is cancelled — the current
 * source lives on videos.files.wordpress.com and will die with it.
 */
const VIDEO_SRC = "https://videos.files.wordpress.com/CT9SbqOV/collection-cloud.mp4";

export function VideoIntro() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold text-brand-900">
            Get to know us in under 3 minutes
          </h2>
          <p className="mt-4 text-base leading-7 text-brand-800">
            Built to replace scattered tools and manual processes, Collections
            Cloud connects every stage of the credit control journey into a
            single, coherent experience.
          </p>
          <p className="mt-3 text-base leading-7 text-brand-800">
            Understand customer risk, manage conversations, track actions and
            progress cases through compliant recovery routes — without leaving
            the system, on any device.
          </p>
        </div>
        <video
          controls
          preload="none"
          playsInline
          className="aspect-video w-full rounded-2xl bg-brand-900 object-cover shadow-lg"
        >
          <source src={VIDEO_SRC} type="video/mp4" />
          Your browser does not support embedded video —{" "}
          <a href={VIDEO_SRC}>download the introduction video</a> instead.
        </video>
      </div>
    </section>
  );
}
