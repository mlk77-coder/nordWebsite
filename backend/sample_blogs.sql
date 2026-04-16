-- Sample Blog Posts for Testing
-- Insert three published blog posts with complete data

INSERT INTO `blogs` (
    `title`,
    `paragraph1`,
    `paragraph2`,
    `paragraph3`,
    `paragraph1_title`,
    `paragraph2_title`,
    `paragraph3_title`,
    `category`,
    `author`,
    `image_url`,
    `image_position`,
    `youtube_url`,
    `status`,
    `language`,
    `published_at`,
    `created_at`,
    `updated_at`
) VALUES
-- Blog Post 1: Workplace Safety
(
    'Essential Workplace Safety Guidelines for 2024',
    'Workplace safety is more critical than ever in today\'s fast-paced industrial environment. With evolving regulations and new technologies, organizations must stay ahead of potential hazards to protect their workforce. This comprehensive guide explores the fundamental principles of workplace safety and how they apply to modern work environments.',
    'Understanding risk assessment is the cornerstone of any effective safety program. Organizations should conduct regular safety audits, identify potential hazards, and implement preventive measures. This includes proper training for all employees, maintaining equipment, and ensuring compliance with local and international safety standards. Regular safety drills and emergency preparedness exercises are essential components of a robust safety culture.',
    'Technology plays an increasingly important role in workplace safety. From IoT sensors that monitor environmental conditions to AI-powered predictive analytics that identify potential risks before they become incidents, modern safety solutions are transforming how organizations approach worker protection. Investing in these technologies not only improves safety outcomes but also demonstrates a commitment to employee wellbeing.',
    'Introduction to Workplace Safety',
    'Risk Assessment and Prevention',
    'Technology in Safety Management',
    'Safety',
    'Sarah Johnson',
    'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800',
    'before_all_paragraphs',
    NULL,
    'published',
    'en',
    NOW(),
    NOW(),
    NOW()
),

-- Blog Post 2: Environmental Compliance
(
    'Navigating Environmental Compliance in Manufacturing',
    'Environmental compliance has become a critical concern for manufacturing companies worldwide. As regulations become more stringent and public awareness of environmental issues grows, organizations must prioritize sustainable practices. This article examines the key aspects of environmental compliance and provides practical strategies for implementation.',
    'Effective environmental management requires a systematic approach. Companies should establish clear environmental policies, conduct regular environmental impact assessments, and implement monitoring systems to track emissions, waste, and resource consumption. Training employees on environmental best practices and creating a culture of sustainability are equally important. Many organizations are finding that environmental compliance not only meets regulatory requirements but also leads to cost savings through improved efficiency.',
    'Looking ahead, the future of environmental compliance will be shaped by emerging technologies and evolving regulations. Digital tools for environmental monitoring, blockchain for supply chain transparency, and circular economy principles are becoming mainstream. Companies that proactively embrace these trends will be better positioned to meet future challenges while contributing to global sustainability goals.',
    'The Importance of Environmental Compliance',
    'Implementing Environmental Management Systems',
    'Future Trends in Environmental Sustainability',
    'Environment',
    'Michael Chen',
    'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=800',
    'after_paragraph_1',
    NULL,
    'published',
    'en',
    NOW(),
    NOW(),
    NOW()
),

-- Blog Post 3: Health and Safety Training
(
    'Building an Effective Health and Safety Training Program',
    'A well-designed health and safety training program is essential for creating a safe workplace. Training not only ensures compliance with regulations but also empowers employees to identify and mitigate risks. This guide explores best practices for developing and implementing comprehensive safety training programs that engage employees and drive real behavioral change.',
    'Successful training programs combine multiple learning methods to accommodate different learning styles. Interactive workshops, hands-on demonstrations, e-learning modules, and regular refresher courses all play important roles. The key is to make training relevant, practical, and engaging. Use real-world scenarios, encourage questions and discussions, and provide opportunities for employees to practice safety procedures in controlled environments.',
    'Measuring the effectiveness of safety training is crucial for continuous improvement. Organizations should track key metrics such as incident rates, near-miss reports, training completion rates, and employee feedback. Regular assessments help identify knowledge gaps and areas where additional training may be needed. Remember that safety training is not a one-time event but an ongoing process that evolves with your organization\'s needs and industry developments.',
    'Why Safety Training Matters',
    'Designing Engaging Training Programs',
    'Measuring Training Effectiveness',
    'Training',
    'Emily Rodriguez',
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800',
    'after_paragraph_2',
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    'published',
    'en',
    NOW(),
    NOW(),
    NOW()
);
