import type { KnowledgeAnswer } from "@/types";

export const sampleQuestions = [
  "من ديجيتال ليبلز؟",
  "ما مجال Digital Labels Jordan؟",
  "كيف يعمل محرّك اعتماد تصميم؟",
  "ماذا نعرف من الموقع فقط؟",
];

export const knowledgeAnswers: KnowledgeAnswer[] = [
  {
    id: "k1",
    question: "من ديجيتال ليبلز؟",
    answer: "ديجيتال ليبلز — Digital Labels Jordan. المجال المعلن: ملصقات وتغليف مرن منذ 2004. المصدر: https://digitallabels.net/",
    citations: [{ title: "digitallabels.net", note: "صفحة عامة / من نحن كما فُحصت" }],
  },
  {
    id: "k2",
    question: "ما مجال Digital Labels Jordan؟",
    answer: "ملصقات وتغليف مرن منذ 2004 — محاكاة الملصق ثلاثية الأبعاد ثم اعتماد التصميم بشرياً قبل الطباعة",
    citations: [{ title: "digitallabels.net", note: "مجال معلن كما فُحص" }],
  },
  {
    id: "k3",
    question: "كيف يعمل محرّك اعتماد تصميم؟",
    answer: "الاقتراح يظهر في اللوح. التنفيذ (سعر، عرض، زيارة) لا يتم إلا باعتماد مدير المبيعات. محاكاة الملصق ثلاثية الأبعاد ثم اعتماد التصميم بشرياً قبل الطباعة",
    citations: [{ title: "هذا التصور", note: "صفحة المحرّك — بيانات تجريبية" }],
  },
  {
    id: "k4",
    question: "ماذا نعرف من الموقع فقط؟",
    answer: "الموقع قوي تقنياً لكن طلب العمل يمر بالدردشة. لا طابور اعتماد تصميم ظاهر. أرقام اللوح تجريبية.",
    citations: [{ title: "digitallabels.net", note: "ما هو منشور فقط" }],
  },
];

export const fallbackKnowledgeAnswer: KnowledgeAnswer = {
  id: "fallback",
  question: "",
  answer: "لا إجابة من مصدر معتمد داخل هذا التصور. نعتذر بدل الاختراع. اسأل المبيعات أو راجع الموقع.",
  citations: [{ title: "قاعدة الصدق", note: "المصدر أو الاعتذار" }],
};
