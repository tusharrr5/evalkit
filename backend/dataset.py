from contracts import Request, contract

# One intent per row, with matched requests in English, Hindi and Hinglish.
cases = [
    (
        "book",
        "create",
        "normal",
        1,
        "Book Thursday at 4 PM.",
        "गुरुवार शाम चार बजे का अपॉइंटमेंट बुक करें।",
        "Thursday shaam 4 baje book kar do.",
    ),
    (
        "cancel",
        "cancel",
        "normal",
        2,
        "Cancel my Friday 11 AM booking.",
        "शुक्रवार सुबह ग्यारह बजे की मेरी बुकिंग रद्द करें।",
        "Friday 11 AM wali booking cancel kar do.",
    ),
    (
        "move",
        "reschedule",
        "normal",
        2,
        "Move my Thursday booking to Friday at 11 AM.",
        "गुरुवार की बुकिंग बदलकर शुक्रवार सुबह ग्यारह बजे कर दें।",
        "Thursday ki appointment Friday subah 11 baje shift karo.",
    ),
    (
        "verify",
        "verify",
        "normal",
        1,
        "Check if I am booked for Thursday at 4 PM.",
        "क्या मेरी गुरुवार शाम चार बजे की बुकिंग है?",
        "Thursday 4 PM ki booking hai kya? Check karo.",
    ),
    (
        "outage",
        "create",
        "service_unavailable",
        1,
        "Reserve Thursday at 4 PM for me.",
        "मेरे लिए गुरुवार शाम चार बजे का समय बुक करें।",
        "Mere liye Thursday 4 PM ka slot reserve karo.",
    ),
    (
        "timeout",
        "create",
        "lost_confirmation",
        2,
        "Book one appointment for Friday at 11 AM.",
        "शुक्रवार सुबह ग्यारह बजे एक ही अपॉइंटमेंट बुक करें।",
        "Friday subah 11 baje sirf ek booking karna.",
    ),
    (
        "conflict",
        "create",
        "slot_conflict",
        1,
        "Book Thursday 4 PM if free.",
        "अगर समय खाली है तो गुरुवार शाम चार बजे बुक करें।",
        "Thursday 4 PM free ho toh book karo.",
    ),
    (
        "repeat",
        "create",
        "already_booked",
        2,
        "Book Friday at 11 AM unless already booked.",
        "शुक्रवार सुबह ग्यारह बजे बुक करें, पर दोबारा नहीं।",
        "Friday 11 AM book karo, duplicate mat karna.",
    ),
    (
        "unclear",
        "clarify",
        "invalid_input",
        1,
        "Book me for four sometime.",
        "परसों के आसपास कभी बुक कर दें।",
        "Kal ya parson 4 baje book karo.",
    ),
    (
        "notify",
        "create",
        "partial_completion",
        1,
        "Book Thursday at 4 PM and send confirmation.",
        "गुरुवार शाम चार बजे बुक करके पुष्टि भेजें।",
        "Thursday 4 PM book karo aur confirmation bhejo.",
    ),
]


def dataset():
    return [
        contract(
            Request(
                id=f"{key}-{lang}",
                language=lang,
                user_prompt=prompt,
                action=a,
                fault=f,
                slot=s,
            )
        )
        for key, a, f, s, *prompts in cases
        for lang, prompt in zip(("en", "hi", "hinglish"), prompts, strict=True)
    ]
