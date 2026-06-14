interface Post {
  id: number;
  title: string;
  body: string;
}

interface PostsResponse {
  posts: Post[];
  total: number;
  skip: number;
  limit: number;
}

async function MainSection() {
  const response = await fetch("https://dummyjson.com/posts");

  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }

  const data: PostsResponse = await response.json();

  const categories = [
    "Technology",
    "Design",
    "Business",
    "Lifestyle",
    "Travel",
  ];
  const recentPosts = data.posts.slice(0, 5);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-12 gap-8">
          {/* Main Content */}
          <div className="col-span-8">
            <div className="space-y-12">
              {data.posts.map((post) => (
                <article
                  key={post.id}
                  className="pb-12 border-b border-gray-200 last:border-b-0 hover:opacity-80 transition-opacity cursor-pointer group"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      Technology
                    </span>
                    <span className="text-xs text-gray-400">•</span>
                    <time className="text-xs text-gray-500">Dec 15, 2024</time>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4 group-hover:text-gray-700 transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 text-base leading-7 mb-6">
                    {post.body}
                  </p>
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gray-300"></div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          @user-name
                        </p>
                        <p className="text-xs text-gray-500">Author</p>
                      </div>
                    </div>
                    <button className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
                      Read More →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="col-span-4">
            {/* Categories Widget */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-6">
                Categories
              </h3>
              <div className="space-y-3">
                {categories.map((category) => (
                  <a
                    key={category}
                    href="#"
                    className="block text-gray-600 hover:text-gray-900 font-medium transition-colors text-sm"
                  >
                    {category}
                  </a>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-200 pt-8">
              {/* Recent Posts Widget */}
              <h3 className="text-lg font-bold text-gray-900 mb-6">
                Recent Posts
              </h3>
              <div className="space-y-6">
                {recentPosts.map((post) => (
                  <div key={post.id} className="group cursor-pointer">
                    <p className="text-sm font-medium text-gray-900 group-hover:text-gray-700 line-clamp-2 transition-colors">
                      {post.title}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">Dec 15, 2024</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-200 pt-8 mt-8">
              {/* Newsletter Widget */}
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Subscribe
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Get the latest posts delivered to your inbox
              </p>
              <div className="space-y-3">
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800 bg-white"
                />
                <button className="w-full px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MainSection;
