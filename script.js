const reelsData = [
{
   username: "pixel_raj",
   likeCount: 1190,
   isLiked: true,
   commentCount: 11345,
   caption: "Coding at 2AM hits different 😮‍💻",
   img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=720&h=1280&q=80",
   video: "https://res.cloudinary.com/dikgtb6aa/video/upload/v1764425422/vid0_vsysow.mp4",
   userProfile: "https://randomuser.me/api/portraits/men/32.jpg",
   shareCount: 5230,
   isFollowed: false,
},

{
   username: "night.vibes",
   likeCount: 87000,
   isLiked: false,
   commentCount: 9512,
   caption: "City lights never sleep 🌃",
   img: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=720&h=1280&q=80",
   video: "https://res.cloudinary.com/dikgtb6aa/video/upload/v1764425414/vid9_m9gsoz.mp4",
   userProfile: "https://randomuser.me/api/portraits/women/45.jpg",
   shareCount: 3121,
   isFollowed: true,
},
{
   username: "code.wizard",
   likeCount: 65000,
   isLiked: true,
   commentCount: 5300,
   caption: "When your code finally runs 😌",
   img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=720&h=1280&q=80",
   video: "https://res.cloudinary.com/dikgtb6aa/video/upload/v1764425403/vid2_vbpb8d.mp4",
   userProfile: "https://randomuser.me/api/portraits/men/18.jpg",
   shareCount: 2100,
   isFollowed: false,
},

{
   username: "nature.exe",
   likeCount: 92000,
   isLiked: false,
   commentCount: 10411,
   caption: "Peace > People 🌿",
   img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=720&h=1280&q=80",
   video: "https://res.cloudinary.com/dikgtb6aa/video/upload/v1764425407/vid8_rl01ge.mp4",
   userProfile: "https://randomuser.me/api/portraits/women/12.jpg",
   shareCount: 4500,
   isFollowed: true,
},

{
   username: "sky.dream",
   likeCount: 144000,
   isLiked: true,
   commentCount: 22190,
   caption: "I wanna touch the clouds ☁️",
   img: "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?auto=format&fit=crop&w=720&h=1280&q=80",
   video: "https://res.cloudinary.com/dikgtb6aa/video/upload/v1764425414/vid10_xangyq.mp4",
   userProfile: "https://randomuser.me/api/portraits/women/88.jpg",
   shareCount: 9877,
   isFollowed: false,
},

{
   username: "travel.x",
   likeCount: 54000,
   isLiked: false,
   commentCount: 7212,
   caption: "Wander more, worry less ✈️",
   img: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=720&h=1280&q=80",
   video: "https://res.cloudinary.com/dikgtb6aa/video/upload/v1764425411/vid7_u2e0ob.mp4",
   userProfile: "https://randomuser.me/api/portraits/men/45.jpg",
   shareCount: 1800,
   isFollowed: true,
},

{
   username: "focus.mode",
   likeCount: 102000,
   isLiked: true,
   commentCount: 13100,
   caption: "Grind in silence 🤫",
   img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=720&h=1280&q=80",
   video: "https://res.cloudinary.com/dikgtb6aa/video/upload/v1764425411/vid6_i9p6id.mp4",
   userProfile: "https://randomuser.me/api/portraits/men/65.jpg",
   shareCount: 6600,
   isFollowed: false,
},

{
   username: "visual.art",
   likeCount: 71000,
   isLiked: false,
   commentCount: 8291,
   caption: "Art is freedom 🎨",
   img: "https://images.unsplash.com/photo-1526045612212-70caf35c14df?auto=format&fit=crop&w=720&h=1280&q=80",
   video: "https://res.cloudinary.com/dikgtb6aa/video/upload/v1764425405/vid5_jckzeg.mp4",
   userProfile: "https://randomuser.me/api/portraits/women/60.jpg",
   shareCount: 3900,
   isFollowed: false,
},
{
   username: "tech.maniac",
   likeCount: 156000,
   isLiked: true,
   commentCount: 33333,
   caption: "I don’t need sleep, I need WiFi 📡",
   img: "https://images.unsplash.com/photo-1504805572947-34fad45aed93?auto=format&fit=crop&w=720&h=1280&q=80",
   video: "https://res.cloudinary.com/dikgtb6aa/video/upload/v1764425416/vid4_m0xxvf.mp4",
   userProfile: "https://randomuser.me/api/portraits/men/20.jpg",
   shareCount: 12000,
   isFollowed: true,
},

{
   username: "alone.wolf",
   likeCount: 44000,
   isLiked: false,
   commentCount: 3290,
   caption: "Peace in silence 🐺",
   img: "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=720&h=1280&q=80",
   video: "https://res.cloudinary.com/dikgtb6aa/video/upload/v1764425403/vid3_sb58nn.mp4",
   userProfile: "https://randomuser.me/api/portraits/men/99.jpg",
   shareCount: 900,
   isFollowed: false,
}
];

let globalSound = false;

function data(){
   var sum = "";
   reelsData.forEach(function(obj,idx){
      sum+=`
            <div class="allreels">
               <div data-index="${idx}" class="sound">
                  <i class="ri-volume-${globalSound?'up':'mute'}-fill"></i>
               </div>
               <div class="reel">
                  <video data-index="${idx}" class='reelvid' autoplay loop ${obj.ismuted?"muted":""} src="${obj.video}"></video>
                  <div class="bottom">
                     <div class="profile">
                        <div class="pic">
                           <img src="${obj.userProfile}" alt="">
                        </div>
                        <h5>${obj.username}</h5>
                        <button data-index="${idx}" class='follow'>${obj.isFollowed?"Unfollow":"Follow"}</button>
                     </div>
                     <div class="caption">
                        <h5>${obj.caption}</h5>
                     </div>
                  </div>
               </div>
               <div class="likesec">
                     <div data-index="${idx}" class="like">
                        <i class="ri-heart-${obj.isLiked ? "fill love" : "line"}"></i>
                        <h4>${obj.likeCount}</h4>
                     </div>
                     <i class="ri-chat-3-line comment"><h4>${obj.commentCount}</h4></i>
                     <i class="ri-send-plane-fill share"><h4>${obj.shareCount}</h4></i>
                     <i class="ri-bookmark-line save"></i>
                     <i class="ri-separator menu"></i>
                     <div class="music">
                        <img src="${obj.img}" alt="">
                     </div>
               </div>
            </div>`
   })
   document.querySelector(".hero").innerHTML= sum;
   videoObserver();
}

function videoObserver() {
   const videos = document.querySelectorAll(".reelvid");

   const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
         const video = entry.target;
         const index = video.dataset.index;

         if (entry.isIntersecting) {
            // Screen me dikh rahi reel
            video.play();
            video.muted = !globalSound;


            // Sab aur videos mute
            document.querySelectorAll(".reelvid").forEach(v => {
               if (v !== video) v.muted = true;
            });
         } else {
            video.pause();
         }
      });
   }, { threshold: 0.7 });

   videos.forEach(v => observer.observe(v));
}


document.querySelector(".hero").addEventListener("click", function (dets) {

   const likeBtn = dets.target.closest(".like");

   if (likeBtn) {
      const index = likeBtn.dataset.index;
      const reel = reelsData[index];

      reel.isLiked = !reel.isLiked;
      reel.likeCount += reel.isLiked ? 1 : -1;

      data();  
      return;
   }

   if (dets.target.classList.contains("follow")) {
      const index = dets.target.dataset.index;
      const reel = reelsData[index];
      reel.isFollowed = !reel.isFollowed;
      data();
   }

   if (dets.target.classList.contains("follow")) {
      const index = dets.target.dataset.index;
      const reel = reelsData[index];
      reel.isFollowed = !reel.isFollowed;
      data();
   }


   const soundBtn = dets.target.closest(".sound");
   if (soundBtn) {
      globalSound = !globalSound;
      data();
   }
});

data();
