import React from "react";

const instagramPosts = [
  { id: 1, image: "./images/18.jpg" },
  { id: 2, image: "./images/19.jpg" },
  { id: 3, image: "./images/20.jpg" },
  { id: 4, image: "./images/21.jpg" },
  { id: 5, image: "./images/22.jpg" },
  { id: 6, image: "./images/23.jpg" },
];

const InstagramFeed = () => {
  return (
    <div className="pt-8">
      <div className="max-w-7xl mx-auto">
        <div>
          {/* Header */}
          <div className="text-center space-y-2 flex flex-col items-center justify-center px-4 mb-8">
            <p className="text-xs uppercase tracking-[0.15em] text-(--text-gray) font-bold">
              Newsfeed
            </p>
            <h2 className="text-3xl font-medium text-(--text-dark) md:text-4xl">
              Instagram
            </h2>
            <p className="text-sm text-(--text-dark)">
              Follow us on social media for more discount & promotions
            </p>
            <p className="text-sm text-(--text-gray) font-medium">@3legant._official</p>
          </div>

          {/* Images strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-0">
            {instagramPosts.map((post) => (
              <div key={post.id} className="w-full size-44 lg:h-48">
                <img
                  src={post.image}
                  alt={`Instagram post ${post.id}`}
                  className="w-full h-full object-fill"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstagramFeed;


