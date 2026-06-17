"""
Run: python seed.py
Seeds sample colleges, mentors, and professor sessions.
"""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))

from app.database import SessionLocal, engine
from app.models.models import Base, College, User, MentorProfile, MentorReview, ProfessorProfile, ProfessorSession, StudentProgress
from app.middleware.auth import hash_password
from datetime import datetime, timedelta, timezone

db = SessionLocal()
Base.metadata.create_all(bind=engine)

# ─── COLLEGES ──────────────────────────────────────────────────────────────────
colleges_data = [
    {"name":"Indian Institute of Technology Bombay","short_name":"IIT Bombay","city":"Mumbai","state":"Maharashtra","type":"IIT","ownership":"public","nirf_rank":3,"naac_grade":"A++","website":"https://iitb.ac.in","placement_avg_lpa":25.0,"placement_highest_lpa":3.67,"placement_percent":95.0,"fee_per_year_inr":250000,"branches":["CSE","EE","ME","Civil","Chemical","Aerospace","Maths & Computing"],"entrance_exams":["JEE Advanced"],"facilities":["Research Labs","Hostels","Sports Complex","Library","Innovation Hub"],"tags":["research","placements","innovation","premium"],"description":"One of India's most prestigious engineering institutes with world-class research and industry connections.","established":1958},
    {"name":"Indian Institute of Technology Delhi","short_name":"IIT Delhi","city":"New Delhi","state":"Delhi","type":"IIT","ownership":"public","nirf_rank":2,"naac_grade":"A++","website":"https://iitd.ac.in","placement_avg_lpa":22.0,"placement_highest_lpa":3.0,"placement_percent":96.0,"fee_per_year_inr":250000,"branches":["CSE","ECE","ME","Civil","Chemical","Design","MBA"],"entrance_exams":["JEE Advanced"],"facilities":["Research Labs","Hostels","Sports Complex","Incubation Centre"],"tags":["research","placements","design","premium"],"description":"Premier institute in India's capital with strong industry ties, especially in tech and management.","established":1961},
    {"name":"IIIT Hyderabad","short_name":"IIIT-H","city":"Hyderabad","state":"Telangana","type":"IIIT","ownership":"public","nirf_rank":30,"naac_grade":"A","website":"https://iiit.ac.in","placement_avg_lpa":18.0,"placement_highest_lpa":1.2,"placement_percent":98.0,"fee_per_year_inr":320000,"branches":["CSE","ECE","Computational Linguistics","Smart Grids","Design"],"entrance_exams":["JEE Main","KCET","UGEE"],"facilities":["AI Labs","Design Studios","Hostels","Sports"],"tags":["AI","design","research","placements"],"description":"Specialises in IT and its applications. Strong AI and NLP research. Great for students interested in CS+Design.","established":1998},
    {"name":"Birla Institute of Technology & Science Pilani","short_name":"BITS Pilani","city":"Pilani","state":"Rajasthan","type":"deemed","ownership":"private","nirf_rank":25,"naac_grade":"A","website":"https://bits-pilani.ac.in","placement_avg_lpa":16.0,"placement_highest_lpa":1.2,"placement_percent":92.0,"fee_per_year_inr":580000,"branches":["CSE","ECE","ME","Chemical","Pharmacy","Economics","Finance"],"entrance_exams":["BITSAT"],"facilities":["Research Labs","Hostels","Sports","Student Clubs"],"tags":["flexible curriculum","industry","dual degree","premium"],"description":"Known for flexible curriculum and Practice School. Excellent industry exposure through semester-long internships.","established":1964},
    {"name":"VIT University Vellore","short_name":"VIT Vellore","city":"Vellore","state":"Tamil Nadu","type":"deemed","ownership":"private","nirf_rank":11,"naac_grade":"A++","website":"https://vit.ac.in","placement_avg_lpa":6.5,"placement_highest_lpa":0.44,"placement_percent":90.0,"fee_per_year_inr":200000,"branches":["CSE","ECE","ME","Civil","Biotech","Design","AI & ML"],"entrance_exams":["VITEEE","JEE Main"],"facilities":["Hostels","Sports","Labs","Library","Innovation Hub"],"tags":["placements","diverse","campus life","industry"],"description":"Large private university with great campus life and strong placement record. Welcomes students through VITEEE.","established":1984},
    {"name":"NIT Trichy","short_name":"NIT Trichy","city":"Tiruchirappalli","state":"Tamil Nadu","type":"NIT","ownership":"public","nirf_rank":8,"naac_grade":"A++","website":"https://nitt.edu","placement_avg_lpa":12.0,"placement_highest_lpa":0.72,"placement_percent":88.0,"fee_per_year_inr":150000,"branches":["CSE","ECE","ME","Civil","Chemical","Instrumentation"],"entrance_exams":["JEE Main"],"facilities":["Research Labs","Hostels","Sports Complex","Central Library"],"tags":["NIT","research","placements","south india"],"description":"One of the top NITs in India with excellent faculty and industry connections in Tamil Nadu.","established":1964},
    {"name":"Delhi Technological University","short_name":"DTU","city":"New Delhi","state":"Delhi","type":"state","ownership":"public","nirf_rank":45,"naac_grade":"A","website":"https://dtu.ac.in","placement_avg_lpa":8.0,"placement_highest_lpa":0.55,"placement_percent":82.0,"fee_per_year_inr":80000,"branches":["CSE","ECE","ME","Civil","Software Engineering","IT","Mathematics"],"entrance_exams":["JEE Main","State CET"],"facilities":["Labs","Hostels","Sports","Cafeteria"],"tags":["delhi","affordable","placements","state"],"description":"Delhi's top state engineering college. Affordable fees, strong alumni network, great campus in North Delhi.","established":1941},
    {"name":"SRM Institute of Science and Technology","short_name":"SRM Chennai","city":"Chennai","state":"Tamil Nadu","type":"deemed","ownership":"private","nirf_rank":38,"naac_grade":"A+","website":"https://srmist.edu.in","placement_avg_lpa":5.5,"placement_highest_lpa":0.44,"placement_percent":78.0,"fee_per_year_inr":250000,"branches":["CSE","ECE","ME","Civil","Biotech","AI & ML","Data Science"],"entrance_exams":["SRMJEEE","JEE Main"],"facilities":["Hostels","Sports","Labs","Hospital"],"tags":["diverse","campus life","industry","south india"],"description":"One of India's largest private universities with a vibrant campus and good industry tie-ups.","established":1985},
    {"name":"Manipal Institute of Technology","short_name":"MIT Manipal","city":"Manipal","state":"Karnataka","type":"deemed","ownership":"private","nirf_rank":55,"naac_grade":"A+","website":"https://manipal.edu","placement_avg_lpa":7.0,"placement_highest_lpa":0.45,"placement_percent":80.0,"fee_per_year_inr":350000,"branches":["CSE","ECE","ME","Civil","IT","Biotechnology","Mechatronics"],"entrance_exams":["MET","JEE Main"],"facilities":["Hostels","Sports","Beach Campus","Innovation Centre"],"tags":["campus life","diverse","industry","coastal"],"description":"Famous for its beautiful campus near the sea and a strong culture of student clubs and activities.","established":1957},
    {"name":"Jadavpur University","short_name":"JU Kolkata","city":"Kolkata","state":"West Bengal","type":"state","ownership":"public","nirf_rank":12,"naac_grade":"A","website":"https://jadavpur.edu","placement_avg_lpa":8.5,"placement_highest_lpa":0.5,"placement_percent":80.0,"fee_per_year_inr":15000,"branches":["CSE","ECE","ME","Civil","Chemical","Printing Engineering"],"entrance_exams":["WBJEE","JEE Main"],"facilities":["Research Labs","Library","Cultural Hub"],"tags":["affordable","east india","research","arts"],"description":"One of India's most affordable and reputed universities — a rare blend of technical and liberal arts culture.","established":1955},
]

for c in colleges_data:
    if not db.query(College).filter(College.name == c["name"]).first():
        db.add(College(**c))
db.commit()
print(f"✓ Seeded {len(colleges_data)} colleges")

# ─── MENTOR USERS ──────────────────────────────────────────────────────────────
mentors_data = [
    {"email":"rahul.kapoor@manzilix.com","full_name":"Rahul Kapoor","city":"Bangalore","state":"Karnataka",
     "bio":"IIT Delhi CSE grad now at Google. Helped 200+ students crack JEE and land top tech jobs.",
     "education":[{"degree":"B.Tech CSE","college":"IIT Delhi","year":2018},{"degree":"M.Tech AI","college":"IISc","year":2020}],
     "work_experience":[{"company":"Google","role":"Senior SWE","years":"2020–Present"}],
     "specializations":["JEE Preparation","CS Career","Product Management","Competitive Coding"],
     "streams":["engineering","technology"],"languages":["Hindi","English"],"session_price_inr":999,
     "rating":4.9,"total_reviews":87,"total_sessions":210},
    {"email":"priya.singh@manzilix.com","full_name":"Priya Singh","city":"Hyderabad","state":"Telangana",
     "bio":"IIIT-H grad, UX Lead at Flipkart. Passionate about helping students find the intersection of tech and design.",
     "education":[{"degree":"B.Tech CSE + Design","college":"IIIT Hyderabad","year":2019}],
     "work_experience":[{"company":"Flipkart","role":"UX Lead","years":"2021–Present"},{"company":"InMobi","role":"Product Designer","years":"2019–2021"}],
     "specializations":["UX Design","Product Management","Design Thinking","Portfolio Review"],
     "streams":["engineering","design"],"languages":["Hindi","English","Telugu"],"session_price_inr":799,
     "rating":4.8,"total_reviews":64,"total_sessions":150},
    {"email":"ankit.joshi@manzilix.com","full_name":"Dr. Ankit Joshi","city":"Delhi","state":"Delhi",
     "bio":"AIIMS Delhi MBBS + MD. Guiding NEET aspirants for 5+ years. 95% of my students clear NEET.",
     "education":[{"degree":"MBBS","college":"AIIMS Delhi","year":2017},{"degree":"MD Internal Medicine","college":"AIIMS Delhi","year":2020}],
     "work_experience":[{"company":"AIIMS Delhi","role":"Senior Resident","years":"2020–Present"}],
     "specializations":["NEET Preparation","Medical Career Guidance","Biology Strategy"],
     "streams":["medical","biology"],"languages":["Hindi","English"],"session_price_inr":1299,
     "rating":4.95,"total_reviews":120,"total_sessions":300},
    {"email":"sneha.malhotra@manzilix.com","full_name":"Sneha Malhotra","city":"Mumbai","state":"Maharashtra",
     "bio":"DU grad turned NLSIU alumni. Guiding students through Commerce → CA / Law / MBA transitions.",
     "education":[{"degree":"B.Com (H)","college":"SRCC DU","year":2018},{"degree":"LLB","college":"NLSIU Bangalore","year":2021}],
     "work_experience":[{"company":"Khaitan & Co","role":"Associate Lawyer","years":"2021–Present"}],
     "specializations":["CLAT","CA Foundation","Commerce Careers","MBA Admissions"],
     "streams":["commerce","law","MBA"],"languages":["Hindi","English","Marathi"],"session_price_inr":699,
     "rating":4.7,"total_reviews":45,"total_sessions":110},
]

created_mentors = []
for m in mentors_data:
    user = db.query(User).filter(User.email == m["email"]).first()
    if not user:
        user = User(email=m["email"], full_name=m["full_name"], hashed_password=hash_password("Mentor@123"),
                    role="mentor", city=m["city"], state=m["state"], is_active=True, is_verified=True)
        db.add(user)
        db.flush()
        profile = MentorProfile(
            user_id=user.id, bio=m["bio"], education=m["education"],
            work_experience=m["work_experience"], specializations=m["specializations"],
            streams=m["streams"], languages=m["languages"], session_price_inr=m["session_price_inr"],
            rating=m["rating"], total_reviews=m["total_reviews"], total_sessions=m["total_sessions"],
            is_verified=True, is_available=True, free_intro_available=True
        )
        db.add(profile)
        db.flush()
        # Add sample reviews
        reviews = [
            MentorReview(mentor_id=profile.id, student_name="Arjun S.", rating=5, review="Incredible guidance! Cracked JEE Mains with his strategy."),
            MentorReview(mentor_id=profile.id, student_name="Divya P.", rating=5, review="Very patient and clear explanations. Highly recommend."),
            MentorReview(mentor_id=profile.id, student_name="Rohan M.", rating=4, review="Good session, helped me narrow down my college list."),
        ]
        for r in reviews:
            db.add(r)
        created_mentors.append(profile)

db.commit()
print(f"✓ Seeded {len(mentors_data)} mentors")

# ─── PROFESSORS & SESSIONS ─────────────────────────────────────────────────────
college_iiit = db.query(College).filter(College.short_name == "IIIT-H").first()
college_iitb = db.query(College).filter(College.short_name == "IIT Bombay").first()
college_bits = db.query(College).filter(College.short_name == "BITS Pilani").first()

professor_data = [
    {"email":"prof.verma@manzilix.com","full_name":"Prof. Rajan Verma","college":college_iiit,"department":"CSE & Design","designation":"Associate Professor",
     "sessions":[
         {"title":"Reality of CSE + Design at IIIT-H: Honest Q&A","description":"Ask me anything about curriculum, placements, research, campus life, and career paths. No marketing — just the truth.","topics":["CSE","Design","Placements","Campus Life"],"days_from_now":3},
         {"title":"AI & ML Research at IIIT-H: What Does It Really Look Like?","description":"An insider look at AI research, lab culture, and how undergrads can get involved.","topics":["AI","ML","Research","Labs"],"days_from_now":10},
     ]},
    {"email":"prof.sharma@manzilix.com","full_name":"Prof. Neha Sharma","college":college_iitb,"department":"Computer Science","designation":"Professor",
     "sessions":[
         {"title":"IIT Bombay CSE: Placements, Research & Life After","description":"Candid session about what makes IIT Bombay CSE special, placement reality, and how to get there.","topics":["CSE","JEE Advanced","Placements","Research"],"days_from_now":5},
     ]},
    {"email":"prof.gupta@manzilix.com","full_name":"Prof. Aditya Gupta","college":college_bits,"department":"Computer Science","designation":"Senior Professor",
     "sessions":[
         {"title":"BITS Pilani: Practice School, Dual Degree & Flexibility","description":"How BITS's flexible system helps you explore and build a unique career. Practice School explained in detail.","topics":["BITS","Dual Degree","Internships","Flexibility"],"days_from_now":7},
     ]},
]

for pd in professor_data:
    user = db.query(User).filter(User.email == pd["email"]).first()
    if not user:
        user = User(email=pd["email"], full_name=pd["full_name"], hashed_password=hash_password("Prof@123"),
                    role="professor", is_active=True, is_verified=True)
        db.add(user)
        db.flush()
        profile = ProfessorProfile(
            user_id=user.id,
            college_id=pd["college"].id if pd["college"] else None,
            department=pd["department"],
            designation=pd["designation"],
            is_verified=True
        )
        db.add(profile)
        db.flush()
        for sess in pd["sessions"]:
            scheduled = datetime.now(timezone.utc) + timedelta(days=sess["days_from_now"])
            s = ProfessorSession(
                professor_id=profile.id,
                title=sess["title"],
                description=sess["description"],
                scheduled_at=scheduled,
                duration_minutes=60,
                max_students=30,
                topics=sess["topics"],
                status="scheduled",
                is_free=True,
                meet_link=f"https://meet.google.com/manzilix-prof-{profile.id}"
            )
            db.add(s)

db.commit()
print("✓ Seeded professors and sessions")

# ─── DEMO STUDENT ──────────────────────────────────────────────────────────────
if not db.query(User).filter(User.email == "student@demo.com").first():
    student = User(email="student@demo.com", full_name="Demo Student", hashed_password=hash_password("Demo@123"),
                   role="student", city="Meerut", state="Uttar Pradesh", class_year=12, stream="science", is_active=True)
    db.add(student)
    db.flush()
    db.add(StudentProgress(user_id=student.id))
    db.commit()
    print("✓ Demo student: student@demo.com / Demo@123")

db.close()
print("\n✅ Seed complete!")
