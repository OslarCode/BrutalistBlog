import React from "react";

const Subscribe = () => {
  return (
    <section className="bg-white border-t-4 border-black py-16 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl font-bold uppercase text-black tracking-tight">
          Join our community
        </h2>
        <p className="mt-4 text-gray-700 font-mono">
          Stay updated with the latest posts and insights.
        </p>
        <form
          name="email-form"
          method="get"
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <input
            type="email"
            placeholder="Enter your email"
            required
            className="w-full sm:w-auto px-4 py-2 border-2 border-black text-sm font-mono focus:outline-none focus:bg-gray-100 transition-colors"
          />
          <button
            type="submit"
            className="px-6 py-2 border-2 border-black bg-black text-white text-sm font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default Subscribe;
