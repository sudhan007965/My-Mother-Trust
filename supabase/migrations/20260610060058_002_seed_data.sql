/*
# Seed Data for My Mother Charitable Trust

1. Insert default site content for CMS-managed text
2. Insert sample gallery images
3. Insert timeline events from the client website
*/

-- Seed site content
INSERT INTO site_content (key, value, section) VALUES
  ('hero_headline', 'Supporting Cancer, AIDS & Viral Affected Patients', 'hero'),
  ('hero_subheadline', 'Empowering Lives Through Care, Awareness & Education', 'hero'),
  ('about_paragraph_1', 'Our trust is dedicated to supporting individuals affected by cancer, AIDS, and severe viral infections by providing medical assistance, physical development, and essential care. We aim to spread awareness and offer specialized treatments for those in critical stages of these illnesses. Additionally, we promote micro-finance initiatives, SHGs, and MSMEs, and work on publications and media outreach related to health issues.', 'about'),
  ('about_paragraph_2', 'Our trust also focuses on establishing and running educational institutions, offering technical, medical, and vocational training, including specialized programs for underprivileged and handicapped individuals, fostering holistic development and inclusive education.', 'about'),
  ('vision', 'To achieve welfare and development of socio and economic status of poor and downtrodden people and ensure better survival of depressed people especially women, children, youths, old aged people, inclusive of socially excluded people, poor, depressed, destitute and differently abled persons.', 'about'),
  ('mission', 'To guide to have educational support for getting employment, income generation, economic development, utilization of available health and medical facilities and attain health promotion, empowerment of all weaker section with unity, group action, community participation.', 'about'),
  ('contact_phone', '+91 70942 02363', 'contact'),
  ('contact_email', 'mymothercharitabletrust@gmail.com', 'contact'),
  ('contact_address', 'Door No 2/166A, Royal City Nagar, Pulivalam P.O., Thiruvarur District, Tamil Nadu, 610109', 'contact')
ON CONFLICT (key) DO NOTHING;

-- Seed gallery images
INSERT INTO gallery_images (title, category, image_url, description, sort_order) VALUES
  ('Blood Donation Camp', 'blood', 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=800', 'Blood donation camp at Pulivalam with 50 donors', 1),
  ('Cancer Awareness', 'cancer', 'https://images.pexels.com/photos/7659564/pexels-photo-7659564.jpeg?auto=compress&cs=tinysrgb&w=800', 'Cancer awareness pamphlet distribution', 2),
  ('Eye Camp', 'eye', 'https://images.pexels.com/photos/5752290/pexels-photo-5752290.jpeg?auto=compress&cs=tinysrgb&w=800', 'Free eye treatment camp', 3),
  ('Tree Planting', 'sapling', 'https://images.pexels.com/photos/1547813/pexels-photo-1547813.jpeg?auto=compress&cs=tinysrgb&w=800', 'Environmental awareness and sapling distribution', 4),
  ('Blood Donation', 'blood', 'https://images.pexels.com/photos/4386465/pexels-photo-4386465.jpeg?auto=compress&cs=tinysrgb&w=800', 'Community blood donation drive', 5),
  ('Awareness Campaign', 'cancer', 'https://images.pexels.com/photos/7659570/pexels-photo-7659570.jpeg?auto=compress&cs=tinysrgb&w=800', 'Cancer prevention awareness', 6),
  ('Eye Check-up', 'eye', 'https://images.pexels.com/photos/5752288/pexels-photo-5752288.jpeg?auto=compress&cs=tinysrgb&w=800', 'Eye examination camp', 7),
  ('Sapling Distribution', 'sapling', 'https://images.pexels.com/photos/1002703/pexels-photo-1002703.jpeg?auto=compress&cs=tinysrgb&w=800', 'Tree planting initiative', 8)
ON CONFLICT DO NOTHING;

-- Seed events / timeline
INSERT INTO events (title, description, event_date, location, category) VALUES
  ('Blood Donation Camp at Pulivalam', 'A blood donation camp was held at Pulivalam Rajalakshmi marriage hall near Tiruvarur, inaugurated by Deputy Superintendent of Police Manikandan. Joint effort by My Mother Charitable Trust, Anbagam Charitable Trust, and Tiruvarur Government Medical College. 50 individuals donated blood.', '2025-06-15', 'Pulivalam, Tiruvarur', 'blood'),
  ('Cancer Awareness at Thiruvarur Bus Station', 'My Mother Charity and Rotary Club Kings organized a cancer awareness pamphlet distribution program under the leadership of City Police Inspector Ramesh. Police Inspector Ramesh explained to the general public about the effects of cancer.', '2025-05-20', 'Thiruvarur Bus Station', 'cancer'),
  ('Free Eye Camp & Sapling Distribution', 'At Kitaramkondan Thiagarajah School in Tiruvarur Urban, free eye treatment camp and saplings were distributed to the public on environmental awareness followed by pamphlets on cancer.', '2025-04-10', 'Kitaramkondan Thiagarajah School, Tiruvarur', 'eye'),
  ('Blood Typing Camp & Cancer Awareness at Thiruvika College', 'Thiruvika Government College of Arts, Thiruvarur, hosted a Blood Typing Camp and Cancer Awareness Program. Cancer prevention leaflets were distributed to thousands of students.', '2025-03-15', 'Thiruvika Government College, Thiruvarur', 'cancer')
ON CONFLICT DO NOTHING;
