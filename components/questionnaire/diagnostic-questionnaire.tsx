"use client";

import { AnimatePresence, LazyMotion, m, useReducedMotion } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";

import { Container } from "@/components/layout/container";
import { DiagnosticProgress } from "@/components/questionnaire/diagnostic-progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  getQuestion,
  getQuestionCount,
  questionnaireContent,
} from "@/lib/questionnaire/questions";
import {
  getAnswerFeedback,
  getDiagnosticPhaseIndex,
} from "@/lib/questionnaire/experience";
import { pruneHiddenAnswers } from "@/lib/diagnostic/ruleEngine";
import {
  createDiagnosticSubmission,
  type QuestionnaireSubmitHandler,
} from "@/lib/questionnaire/submission";
import { validateQuestion } from "@/lib/questionnaire/validation";
import { cn } from "@/lib/utils";
import type {
  ContactAnswer,
  ProjectStage,
  QuestionnaireAnswers,
  QuestionnaireQuestion,
  QuestionId,
  QuestionOption,
} from "@/types/questionnaire";

type DiagnosticQuestionnaireProps = {
  onComplete?: QuestionnaireSubmitHandler;
};

type AnswerValue = QuestionnaireAnswers[QuestionId];

const loadMotionFeatures = () =>
  import("@/components/motion/dom-animation").then((module) => module.default);

const stepVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 36 : -36,
  }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -24 : 24,
  }),
};

function setAnswer(
  answers: QuestionnaireAnswers,
  id: QuestionId,
  value: AnswerValue,
): QuestionnaireAnswers {
  let nextAnswers: QuestionnaireAnswers;

  if (id === "stage" && answers.stage !== value) {
    nextAnswers = {
      ...answers,
      stage: value as ProjectStage,
      legalForm: undefined,
      teamSize: undefined,
      services: undefined,
      timeline: undefined,
    };
  } else {
    nextAnswers = { ...answers, [id]: value } as QuestionnaireAnswers;
  }

  return pruneHiddenAnswers(nextAnswers);
}

function ChoiceMark({ selected }: { selected: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-5 shrink-0 items-center justify-center rounded-full border text-[0.6875rem] font-bold transition-colors",
        selected
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border-strong bg-surface text-transparent",
      )}
    >
      ✓
    </span>
  );
}

type ChoiceListProps = {
  multiple?: boolean;
  name: string;
  options: QuestionOption[];
  selectedValues: string[];
  onChange: (value: string) => void;
};

function ChoiceList({
  multiple = false,
  name,
  onChange,
  options,
  selectedValues,
}: ChoiceListProps) {
  return (
    <div className={cn("grid gap-2.5", options.length > 4 && "sm:grid-cols-2")}>
      {options.map((option, index) => {
        const selected = selectedValues.includes(option.value);

        return (
          <label
            key={option.value}
            className={cn(
              "group relative flex min-h-16 cursor-pointer items-start gap-3 rounded-lg border bg-surface p-3.5 shadow-xs transition-[border-color,background-color,box-shadow,transform] duration-150 ease-standard hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-sm",
              selected && "border-primary/60 bg-brand-50 shadow-sm",
            )}
          >
            <input
              className="peer sr-only"
              type={multiple ? "checkbox" : "radio"}
              name={name}
              value={option.value}
              checked={selected}
              onChange={() => onChange(option.value)}
            />
            <span
              aria-hidden="true"
              className="mt-0.5 hidden size-6 shrink-0 items-center justify-center rounded-sm border border-border bg-surface font-mono text-[0.6875rem] font-semibold text-muted-foreground sm:flex"
            >
              {index + 1}
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-center gap-2">
                <span className="block text-sm leading-5 font-semibold text-foreground sm:text-base">
                  {option.label}
                </span>
                {option.badge ? (
                  <Badge variant="primary" size="sm">
                    {option.badge}
                  </Badge>
                ) : null}
              </span>
              {option.description ? (
                <span className="mt-1 block text-sm leading-5 text-muted-foreground">
                  {option.description}
                </span>
              ) : null}
            </span>
            <ChoiceMark selected={selected} />
            <span className="pointer-events-none absolute inset-0 rounded-lg peer-focus-visible:ring-3 peer-focus-visible:ring-ring/25" />
          </label>
        );
      })}
    </div>
  );
}

type QuestionFieldsProps = {
  answers: QuestionnaireAnswers;
  error: string | null;
  errorId: string;
  onAnswer: (id: QuestionId, value: AnswerValue) => void;
  onSingleChoice: (id: QuestionId, value: string) => void;
  question: QuestionnaireQuestion;
};

function QuestionFields({
  answers,
  error,
  errorId,
  onAnswer,
  onSingleChoice,
  question,
}: QuestionFieldsProps) {
  const fieldId = useId();

  if (question.type === "single") {
    const value = answers[question.id];

    return (
      <ChoiceList
        name={fieldId}
        options={question.options}
        selectedValues={typeof value === "string" ? [value] : []}
        onChange={(nextValue) => onSingleChoice(question.id, nextValue)}
      />
    );
  }

  if (question.type === "multi") {
    const selectedValues = answers.services ?? [];

    return (
      <ChoiceList
        multiple
        name={fieldId}
        options={question.options}
        selectedValues={selectedValues}
        onChange={(nextValue) => {
          const nextValues = selectedValues.includes(nextValue)
            ? selectedValues.filter((value) => value !== nextValue)
            : [...selectedValues, nextValue];

          onAnswer(question.id, nextValues);
        }}
      />
    );
  }

  if (question.type === "select") {
    return (
      <div>
        <label htmlFor={fieldId} className="sr-only">
          {question.title}
        </label>
        <Select
          id={fieldId}
          controlSize="lg"
          value={answers.canton ?? ""}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => onAnswer(question.id, event.target.value)}
          className="h-14 rounded-lg bg-surface text-base"
        >
          <option value="" disabled>
            {question.placeholder}
          </option>
          {question.options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      </div>
    );
  }

  if (question.type === "textarea") {
    const value = answers.activity ?? "";

    return (
      <div className="space-y-2">
        <label htmlFor={fieldId} className="sr-only">
          {question.title}
        </label>
        <Textarea
          id={fieldId}
          rows={5}
          value={value}
          maxLength={question.maxLength}
          placeholder={question.placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={`${fieldId}-hint${error ? ` ${errorId}` : ""}`}
          onChange={(event) => onAnswer(question.id, event.target.value)}
          className="min-h-36 rounded-lg p-4 text-base leading-7"
        />
        <div
          id={`${fieldId}-hint`}
          className="flex items-start justify-between gap-4 text-xs leading-5 text-muted-foreground"
        >
          <span>{question.hint}</span>
          <span aria-label={`${value.length} caractères sur ${question.maxLength}`}>
            {value.length}/{question.maxLength}
          </span>
        </div>
      </div>
    );
  }

  const contact: ContactAnswer = answers.contact ?? { firstName: "", email: "" };

  return (
    <div className="space-y-5">
      <ul className="grid gap-2 rounded-lg border border-primary/10 bg-brand-soft p-4 sm:grid-cols-2">
        {question.unlockBenefits.map((benefit) => (
          <li
            key={benefit}
            className="flex items-start gap-2 text-xs leading-5 text-brand-soft-foreground"
          >
            <span aria-hidden="true" className="font-bold text-success">
              ✓
            </span>
            {benefit}
          </li>
        ))}
      </ul>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor={`${fieldId}-name`}
            className="text-sm font-medium text-foreground"
          >
            {question.firstNameLabel}
          </label>
          <Input
            id={`${fieldId}-name`}
            name="given-name"
            autoComplete="given-name"
            controlSize="lg"
            value={contact.firstName}
            placeholder={question.firstNamePlaceholder}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            onChange={(event) =>
              onAnswer(question.id, { ...contact, firstName: event.target.value })
            }
            className="h-14 rounded-lg"
          />
        </div>
        <div className="space-y-2">
          <label
            htmlFor={`${fieldId}-email`}
            className="text-sm font-medium text-foreground"
          >
            {question.emailLabel}
          </label>
          <Input
            id={`${fieldId}-email`}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            controlSize="lg"
            value={contact.email}
            placeholder={question.emailPlaceholder}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            onChange={(event) =>
              onAnswer(question.id, { ...contact, email: event.target.value })
            }
            className="h-14 rounded-lg"
          />
        </div>
      </div>
      <div className="flex items-start gap-2.5 rounded-md border border-border bg-surface-subtle px-3.5 py-3 text-xs leading-5 text-muted-foreground">
        <span aria-hidden="true" className="mt-px text-success">
          ●
        </span>
        <p>{question.privacyNote}</p>
      </div>
    </div>
  );
}

export function DiagnosticQuestionnaire({ onComplete }: DiagnosticQuestionnaireProps) {
  const prefersReducedMotion = useReducedMotion();
  const [answers, setAnswers] = useState<QuestionnaireAnswers>({});
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [isComplete, setIsComplete] = useState(false);
  const [isFinishing, setIsFinishing] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const feedbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const validationErrorId = useId();
  const question = getQuestion(currentStep, answers);
  const questionCount = getQuestionCount(answers);
  const progress = isComplete ? 100 : ((currentStep + 1) / questionCount) * 100;
  const activePhase = isComplete ? 5 : getDiagnosticPhaseIndex(question.id);

  function clearAdvanceTimer() {
    if (advanceTimer.current) {
      clearTimeout(advanceTimer.current);
      advanceTimer.current = null;
    }
  }

  function clearFeedbackTimer() {
    if (feedbackTimer.current) {
      clearTimeout(feedbackTimer.current);
      feedbackTimer.current = null;
    }
  }

  function showFeedback(id: QuestionId, value: AnswerValue) {
    const message = getAnswerFeedback(id, value);
    if (!message) return;

    clearFeedbackTimer();
    setFeedback(message);
    feedbackTimer.current = setTimeout(() => setFeedback(null), 2400);
  }

  useEffect(
    () => () => {
      if (advanceTimer.current) clearTimeout(advanceTimer.current);
      if (feedbackTimer.current) clearTimeout(feedbackTimer.current);
    },
    [],
  );

  useEffect(() => {
    const frame = requestAnimationFrame(() =>
      headingRef.current?.focus({ preventScroll: true }),
    );
    return () => cancelAnimationFrame(frame);
  }, [currentStep, isComplete]);

  function handleAnswer(id: QuestionId, value: AnswerValue) {
    setAnswers((currentAnswers) => setAnswer(currentAnswers, id, value));
    setError(null);
    showFeedback(id, value);
  }

  async function advance(nextAnswers = answers) {
    clearAdvanceTimer();

    const currentQuestion = getQuestion(currentStep, nextAnswers);
    const validation = validateQuestion(
      currentQuestion.id,
      nextAnswers[currentQuestion.id],
    );

    if (!validation.success) {
      setError(validation.message);
      return;
    }

    setError(null);

    const nextQuestionCount = getQuestionCount(nextAnswers);

    if (currentStep < nextQuestionCount - 1) {
      setDirection(1);
      setCurrentStep((step) => step + 1);
      return;
    }

    setIsFinishing(true);

    try {
      const payload = createDiagnosticSubmission(nextAnswers);
      await onComplete?.(payload);
      setIsComplete(true);
    } catch {
      setError(questionnaireContent.errors.submission);
    } finally {
      setIsFinishing(false);
    }
  }

  function handleSingleChoice(id: QuestionId, value: string) {
    const nextAnswers = setAnswer(answers, id, value);
    setAnswers(nextAnswers);
    setError(null);
    showFeedback(id, value);
    clearAdvanceTimer();
    advanceTimer.current = setTimeout(
      () => void advance(nextAnswers),
      prefersReducedMotion ? 0 : 240,
    );
  }

  function goBack() {
    clearAdvanceTimer();
    clearFeedbackTimer();
    setFeedback(null);
    setError(null);

    if (currentStep > 0) {
      setDirection(-1);
      setCurrentStep((step) => step - 1);
    }
  }

  function reviewAnswers() {
    setIsComplete(false);
    setDirection(-1);
    setCurrentStep(questionCount - 1);
  }

  function restart() {
    clearAdvanceTimer();
    clearFeedbackTimer();
    setAnswers({});
    setError(null);
    setDirection(-1);
    setCurrentStep(0);
    setIsComplete(false);
  }

  const motionTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <section
        aria-labelledby="questionnaire-page-title"
        className="relative isolate min-h-[calc(100svh-4rem)] overflow-hidden py-10 sm:py-14 lg:py-18"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-[image:var(--ds-page-glow)]"
        />
        <Container size="lg">
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:gap-14">
            <header className="lg:sticky lg:top-24">
              <Badge variant="primary" size="lg" dot>
                {questionnaireContent.page.badge}
              </Badge>
              <h1
                id="questionnaire-page-title"
                className="mt-5 max-w-xl text-3xl leading-[1.08] font-semibold tracking-[-0.04em] text-foreground sm:text-4xl lg:text-5xl"
              >
                {questionnaireContent.page.title}
              </h1>
              <p className="mt-4 max-w-lg text-base leading-7 text-muted-foreground lg:text-lg lg:leading-8">
                {questionnaireContent.page.description}
              </p>
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                {questionnaireContent.page.reassurance.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span aria-hidden="true" className="text-success">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </header>

            <div className="overflow-hidden rounded-2xl border border-border/80 bg-surface/95 shadow-xl backdrop-blur-sm">
              <div className="border-b border-border bg-surface-subtle/70 px-5 py-4 sm:px-8">
                <DiagnosticProgress activePhase={activePhase} progress={progress} />
                <div className="mt-3 min-h-5" aria-live="polite">
                  {feedback ? (
                    <m.p
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 text-xs font-medium text-success-foreground"
                    >
                      <span aria-hidden="true">✓</span>
                      {feedback}
                    </m.p>
                  ) : null}
                </div>
              </div>

              <div className="min-h-[34rem] px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
                <AnimatePresence initial={false} mode="wait" custom={direction}>
                  {isComplete ? (
                    <m.div
                      key="complete"
                      custom={direction}
                      variants={stepVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={motionTransition}
                      className="flex min-h-[28rem] flex-col justify-center"
                    >
                      <div className="flex size-14 items-center justify-center rounded-xl bg-success-soft text-2xl text-success-foreground shadow-xs">
                        ✓
                      </div>
                      <p className="mt-6 text-xs font-semibold tracking-[0.14em] text-primary uppercase">
                        {questionnaireContent.completion.eyebrow}
                      </p>
                      <h2
                        ref={headingRef}
                        tabIndex={-1}
                        className="mt-2 max-w-xl text-2xl leading-tight font-semibold tracking-[-0.025em] outline-none sm:text-3xl"
                      >
                        {questionnaireContent.completion.title}
                      </h2>
                      <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
                        {questionnaireContent.completion.description}
                      </p>
                      <ul className="mt-6 grid gap-2.5 sm:grid-cols-3">
                        {questionnaireContent.completion.highlights.map((item) => (
                          <li
                            key={item}
                            className="rounded-md border border-border bg-surface-subtle p-3 text-sm leading-5 text-foreground"
                          >
                            <span aria-hidden="true" className="mr-2 text-success">
                              ✓
                            </span>
                            {item}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <Button size="lg" onClick={reviewAnswers}>
                          {questionnaireContent.completion.review}
                        </Button>
                        <Button size="lg" variant="secondary" onClick={restart}>
                          {questionnaireContent.completion.restart}
                        </Button>
                      </div>
                    </m.div>
                  ) : (
                    <m.form
                      key={question.id}
                      custom={direction}
                      variants={stepVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={motionTransition}
                      noValidate
                      onSubmit={(event) => {
                        event.preventDefault();
                        void advance();
                      }}
                      className="flex min-h-[28rem] flex-col"
                    >
                      <div aria-live="polite">
                        <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
                          {question.eyebrow}
                        </p>
                        <h2
                          ref={headingRef}
                          tabIndex={-1}
                          className="mt-2 max-w-2xl text-2xl leading-tight font-semibold tracking-[-0.025em] text-foreground outline-none sm:text-3xl"
                        >
                          {question.title}
                        </h2>
                        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
                          {question.description}
                        </p>
                      </div>

                      <div className="mt-7 flex-1">
                        <QuestionFields
                          answers={answers}
                          question={question}
                          error={error}
                          errorId={validationErrorId}
                          onAnswer={handleAnswer}
                          onSingleChoice={handleSingleChoice}
                        />
                        <div className="min-h-8 pt-3" aria-live="assertive">
                          {error ? (
                            <p
                              id={validationErrorId}
                              role="alert"
                              className="text-sm font-medium text-danger"
                            >
                              {error}
                            </p>
                          ) : question.type === "single" ? (
                            <p className="text-xs text-muted-foreground">
                              {questionnaireContent.navigation.autoAdvance}
                            </p>
                          ) : null}
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-5">
                        <div>
                          {currentStep > 0 ? (
                            <Button
                              type="button"
                              variant="ghost"
                              size="lg"
                              onClick={goBack}
                              className="px-2 sm:px-4"
                            >
                              <span aria-hidden="true">←</span>
                              {questionnaireContent.navigation.back}
                            </Button>
                          ) : null}
                        </div>
                        <Button type="submit" size="lg" disabled={isFinishing}>
                          {currentStep === questionCount - 1
                            ? isFinishing
                              ? questionnaireContent.navigation.finishing
                              : questionnaireContent.navigation.finish
                            : questionnaireContent.navigation.continue}
                          <span aria-hidden="true">→</span>
                        </Button>
                      </div>
                    </m.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </LazyMotion>
  );
}
