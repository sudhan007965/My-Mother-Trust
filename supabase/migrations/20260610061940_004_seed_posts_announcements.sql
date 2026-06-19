/*
# Seed posts and announcements with real trust content
*/

INSERT INTO posts (title, content, excerpt, image_url, category, author_name, is_published, published_at) VALUES
  ('Blood Donation Camp at Pulivalam', 'A blood donation camp was held at Pulivalam Rajalakshmi marriage hall near Tiruvarur, inaugurated by Deputy Superintendent of Police Manikandan. Joint effort by My Mother Charitable Trust, Anbagam Charitable Trust, and Tiruvarur Government Medical College. 50 individuals donated blood.', '50 donors participated in a successful blood donation camp at Pulivalam.', 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=800', 'event', 'My Mother Charitable Trust', true, '2025-06-15'),
  ('Cancer Awareness at Thiruvarur Bus Station', 'My Mother Charity and Rotary Club Kings organized a cancer awareness pamphlet distribution program under the leadership of City Police Inspector Ramesh. Police Inspector Ramesh explained to the general public about the effects of cancer and distributed leaflets.', 'Pamphlet distribution led by City Police Inspector Ramesh, reaching hundreds of commuters.', 'https://images.pexels.com/photos/7659564/pexels-photo-7659564.jpeg?auto=compress&cs=tinysrgb&w=800', 'event', 'My Mother Charitable Trust', true, '2025-05-20'),
  ('Free Eye Camp & Sapling Distribution', 'At Kitaramkondan Thiagarajah School in Tiruvarur Urban, free eye treatment camp and saplings were distributed to the public on environmental awareness followed by pamphlets on cancer. The program was presided over by K Kalachelvi, Founder of My Mother Charity.', 'Held at Kitaramkondan Thiagarajah School, providing eye check-ups and tree saplings.', 'https://images.pexels.com/photos/5752290/pexels-photo-5752290.jpeg?auto=compress&cs=tinysrgb&w=800', 'event', 'My Mother Charitable Trust', true, '2025-04-10'),
  ('Blood Typing Camp at Thiruvika College', 'Thiruvika Government College of Arts, Thiruvarur, hosted a Blood Typing Camp and Cancer Awareness Program. Cancer prevention leaflets were distributed to thousands of students. Distinguished guests included Rajavel and Venkatesh Kumar.', 'Blood typing and pamphlet distribution to over 1000 students at Thiruvika College.', 'https://images.pexels.com/photos/4386465/pexels-photo-4386465.jpeg?auto=compress&cs=tinysrgb&w=800', 'event', 'My Mother Charitable Trust', true, '2025-03-15')
ON CONFLICT DO NOTHING;

INSERT INTO announcements (title, content, priority, is_active) VALUES
  ('Upcoming Medical Camp', 'Free eye treatment camp scheduled for next month at Pulivalam. All are welcome.', 'normal', true),
  ('80G Tax Exemption Available', 'All donations to My Mother Charitable Trust are eligible for 80G tax deduction. PAN: AAHTM5464F', 'high', true)
ON CONFLICT DO NOTHING;
