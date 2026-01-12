-- 启用 UUID 扩展
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 用户表
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  workid VARCHAR(50) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  head_img TEXT,
  email VARCHAR(100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE users DISABLE ROW LEVEL SECURITY;

-- 服装表
CREATE TABLE outfits (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  style VARCHAR(20) NOT NULL, -- casual, formal, sport, street
  image TEXT NOT NULL,
  price VARCHAR(20) NOT NULL,
  color VARCHAR(20) NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE outfits DISABLE ROW LEVEL SECURITY;

-- 宠物表
CREATE TABLE pets (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  type VARCHAR(20) NOT NULL, -- dog, cat, other
  breed VARCHAR(50) NOT NULL,
  age VARCHAR(20) NOT NULL,
  gender VARCHAR(10) NOT NULL, -- 公, 母
  image TEXT NOT NULL,
  location VARCHAR(50) NOT NULL,
  personality VARCHAR(50) NOT NULL,
  hobbies TEXT[], -- 数组类型
  health VARCHAR(100) NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE pets DISABLE ROW LEVEL SECURITY;

-- 宠物商品表
CREATE TABLE pet_products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category VARCHAR(20) NOT NULL, -- clothes, accessories, toys, food
  image TEXT NOT NULL,
  price VARCHAR(20) NOT NULL,
  rating DECIMAL(2,1) NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE pet_products DISABLE ROW LEVEL SECURITY;

-- 试穿历史表
CREATE TABLE try_on_history (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  outfit_id INTEGER REFERENCES outfits(id) ON DELETE CASCADE,
  tried_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, outfit_id)
);

ALTER TABLE try_on_history DISABLE ROW LEVEL SECURITY;

-- 收藏表
CREATE TABLE favorites (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  item_type VARCHAR(20) NOT NULL, -- outfit, pet, product
  item_id INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, item_type, item_id)
);

ALTER TABLE favorites DISABLE ROW LEVEL SECURITY;

-- 购物车表
CREATE TABLE shopping_cart (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  product_id INTEGER REFERENCES pet_products(id) ON DELETE CASCADE,
  quantity INTEGER DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

ALTER TABLE shopping_cart DISABLE ROW LEVEL SECURITY;

-- 创建索引
CREATE INDEX idx_users_workid ON users(workid);
CREATE INDEX idx_outfits_style ON outfits(style);
CREATE INDEX idx_pets_type ON pets(type);
CREATE INDEX idx_pet_products_category ON pet_products(category);
CREATE INDEX idx_try_on_history_user ON try_on_history(user_id);
CREATE INDEX idx_favorites_user ON favorites(user_id);
CREATE INDEX idx_shopping_cart_user ON shopping_cart(user_id);

-- 插入初始服装数据
INSERT INTO outfits (name, style, image, price, color, description) VALUES
('清新白T套装', 'casual', 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400', '¥299', '#FFFFFF', '简约清新的白色T恤套装，适合日常休闲'),
('牛仔休闲装', 'casual', 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400', '¥399', '#4A90E2', '经典牛仔风格，舒适耐穿'),
('舒适卫衣组合', 'casual', 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400', '¥349', '#FFB6C1', '柔软舒适的卫衣，保暖又时尚'),
('简约条纹装', 'casual', 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400', '¥279', '#87CEEB', '简约条纹设计，百搭时尚'),
('经典西装套装', 'formal', 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400', '¥899', '#2C3E50', '正式场合必备，展现专业形象'),
('优雅连衣裙', 'formal', 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400', '¥699', '#E74C3C', '优雅迷人，适合各种正式场合'),
('商务衬衫套装', 'formal', 'https://images.unsplash.com/photo-1488161628813-04466f872be2?w=400', '¥599', '#3498DB', '商务休闲两相宜'),
('职业套裙', 'formal', 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=400', '¥799', '#34495E', '职场女性的最佳选择'),
('运动套装', 'sport', 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400', '¥399', '#FF6B6B', '运动健身必备，透气舒适'),
('瑜伽健身装', 'sport', 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400', '¥329', '#9B59B6', '瑜伽运动专用，柔软贴身'),
('跑步装备', 'sport', 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400', '¥449', '#1ABC9C', '专业跑步装备，提升运动表现'),
('篮球运动装', 'sport', 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400', '¥499', '#F39C12', '篮球运动专用，时尚动感'),
('潮流卫衣', 'street', 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=400', '¥459', '#E67E22', '街头潮流风格，个性十足'),
('嘻哈风套装', 'street', 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400', '¥599', '#95A5A6', '嘻哈风格，展现个性'),
('复古夹克', 'street', 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400', '¥699', '#8E44AD', '复古设计，经典永不过时'),
('街头工装', 'street', 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400', '¥549', '#16A085', '工装风格，实用又时尚');

-- 插入初始宠物数据
INSERT INTO pets (name, type, breed, age, gender, image, location, personality, hobbies, health, description) VALUES
('小白', 'dog', '金毛寻回犬', '2岁', '公', 'https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=400', '北京', '温顺友好', ARRAY['玩飞盘', '游泳', '散步'], '已绝育、已疫苗', '性格温顺,喜欢和人亲近,非常适合家庭饲养'),
('咪咪', 'cat', '英国短毛猫', '1岁', '母', 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400', '上海', '安静优雅', ARRAY['晒太阳', '玩逗猫棒', '睡觉'], '已绝育、已疫苗', '性格温柔,喜欢安静的环境,是完美的陪伴宠物'),
('旺财', 'dog', '威尔士柯基', '3岁', '公', 'https://images.unsplash.com/photo-1612536981610-2e8a36a0e5f1?w=400', '广州', '活泼好动', ARRAY['追球', '跑步', '社交'], '已绝育、已疫苗', '精力充沛,喜欢运动,需要每天足够的活动量'),
('橘子', 'cat', '中华田园猫', '6个月', '公', 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=400', '深圳', '调皮可爱', ARRAY['爬高', '捉迷藏', '玩毛线球'], '已疫苗', '活泼好奇,喜欢探索,适合有耐心的主人'),
('豆豆', 'dog', '玩具贵宾犬', '1岁', '母', 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400', '杭州', '聪明伶俐', ARRAY['学习技能', '玩玩具', '撒娇'], '已绝育、已疫苗', '聪明易训练,体型小巧,非常适合公寓饲养'),
('雪球', 'cat', '布偶猫', '2岁', '母', 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=400', '成都', '温柔粘人', ARRAY['被抱抱', '梳毛', '看窗外'], '已绝育、已疫苗', '性格温顺,喜欢和主人互动,是理想的家庭伴侣');

-- 插入初始宠物商品数据
INSERT INTO pet_products (name, category, image, price, rating, description) VALUES
('可爱卫衣', 'clothes', 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400', '¥89', 4.8, '可爱时尚的宠物卫衣，保暖又好看'),
('公主裙', 'clothes', 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400', '¥129', 4.9, '让您的宠物像公主一样优雅'),
('雨衣套装', 'clothes', 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400', '¥79', 4.7, '雨天出行必备，保持宠物干燥'),
('冬季棉衣', 'clothes', 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400', '¥159', 4.9, '冬季保暖，温暖舒适'),
('蝴蝶结项圈', 'accessories', 'https://images.unsplash.com/photo-1623387641168-d9803ddd3f35?w=400', '¥49', 4.6, '时尚可爱的蝴蝶结项圈'),
('时尚墨镜', 'accessories', 'https://images.unsplash.com/photo-1541364983171-a8ba01e95cfc?w=400', '¥39', 4.5, '让您的宠物更加时尚'),
('可爱发饰', 'accessories', 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=400', '¥29', 4.7, '多种款式，可爱时尚'),
('铃铛项链', 'accessories', 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400', '¥59', 4.8, '清脆铃铛，安全又可爱'),
('互动飞盘', 'toys', 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400', '¥69', 4.8, '户外互动，增进感情'),
('逗猫棒', 'toys', 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400', '¥39', 4.7, '猫咪最爱，互动神器'),
('益智玩具', 'toys', 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400', '¥89', 4.9, '开发智力，锻炼思维'),
('发声球', 'toys', 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400', '¥49', 4.6, '发声玩具，吸引注意力'),
('营养罐头', 'food', 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400', '¥29', 4.9, '营养丰富，美味可口'),
('磨牙零食', 'food', 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400', '¥39', 4.8, '帮助磨牙，保持口腔健康'),
('冻干肉粒', 'food', 'https://images.unsplash.com/photo-1623387641168-d9803ddd3f35?w=400', '¥79', 4.9, '纯肉冻干，营养丰富'),
('营养膏', 'food', 'https://images.unsplash.com/photo-1541364983171-a8ba01e95cfc?w=400', '¥59', 4.7, '补充营养，增强体质');

-- 创建更新时间触发器函数
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- 为需要的表添加更新时间触发器
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_shopping_cart_updated_at BEFORE UPDATE ON shopping_cart
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
