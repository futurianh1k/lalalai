const passport = require('passport');
const KakaoStrategy = require('passport-kakao').Strategy;
const NaverStrategy = require('passport-naver-v2').Strategy;

// In-memory user storage (replace with database in production)
const users = {};

// Serialize user for session
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// Deserialize user from session
passport.deserializeUser((id, done) => {
  done(null, users[id]);
});

// Kakao Strategy
passport.use(new KakaoStrategy({
    clientID: process.env.KAKAO_CLIENT_ID,
    callbackURL: process.env.KAKAO_CALLBACK_URL
  },
  (accessToken, refreshToken, profile, done) => {
    const user = {
      id: `kakao_${profile.id}`,
      provider: 'kakao',
      providerId: profile.id,
      displayName: profile.displayName || profile.username,
      email: profile._json?.kakao_account?.email,
      profileImage: profile._json?.kakao_account?.profile?.profile_image_url,
      accessToken
    };

    // Store user (in production, save to database)
    users[user.id] = user;

    return done(null, user);
  }
));

// Naver Strategy
passport.use(new NaverStrategy({
    clientID: process.env.NAVER_CLIENT_ID,
    clientSecret: process.env.NAVER_CLIENT_SECRET,
    callbackURL: process.env.NAVER_CALLBACK_URL
  },
  (accessToken, refreshToken, profile, done) => {
    const user = {
      id: `naver_${profile.id}`,
      provider: 'naver',
      providerId: profile.id,
      displayName: profile.name || profile.nickname,
      email: profile.email,
      profileImage: profile.profileImage,
      accessToken
    };

    // Store user (in production, save to database)
    users[user.id] = user;

    return done(null, user);
  }
));

module.exports = passport;
