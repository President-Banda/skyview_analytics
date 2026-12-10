"use client";
import React from "react";
import { LayoutGrid } from "./ui/layout-grid";

export function LayoutGridDemo() {
  return (
    <LayoutGrid cards={cards} />
  );
}

const SkeletonOne = () => (
  <div>
    <p className="font-bold md:text-3xl text-xl text-white">
      AWS Cloud Practitioner &amp; Solutions Architect
    </p>
    <p className="font-normal text-base my-3 max-w-lg text-neutral-200">
      Learn AWS through hands-on training, from foundational concepts to designing highly available,
      fault-tolerant cloud architectures.
    </p>
    <p className="text-sm text-orange-300 font-semibold">AWS Authorized · Instructor-Led</p>
  </div>
);

const SkeletonTwo = () => (
  <div>
    <p className="font-bold md:text-3xl text-xl text-white">
      Linux &amp; Open-Source DevOps
    </p>
    <p className="font-normal text-base my-3 max-w-lg text-neutral-200">
      Master Linux system administration, shell scripting, Docker, Terraform, and the
      open-source DevOps tools used in real production environments.
    </p>
    <p className="text-sm text-blue-300 font-semibold">Linux Foundation Aligned · Hands-On Labs</p>
  </div>
);

const SkeletonThree = () => (
  <div>
    <p className="font-bold md:text-3xl text-xl text-white">
      Machine Learning &amp; AI on AWS
    </p>
    <p className="font-normal text-base my-3 max-w-lg text-neutral-200">
      Learn data science fundamentals and deploy production ML models using SageMaker,
      deep learning frameworks, and cloud MLOps pipelines.
    </p>
    <p className="text-sm text-emerald-300 font-semibold">AWS ML Specialty Level · Practical Projects</p>
  </div>
);

const SkeletonFour = () => (
  <div>
    <p className="font-bold md:text-3xl text-xl text-white">
      Kubernetes &amp; Cloud Native
    </p>
    <p className="font-normal text-base my-3 max-w-lg text-neutral-200">
      Container orchestration with Kubernetes, microservices architecture, Helm, and cloud-native
      patterns aligned with KCNA and KCSA certification paths.
    </p>
    <p className="text-sm text-violet-300 font-semibold">Linux Foundation KCNA · Certification Track</p>
  </div>
);

const cards = [
  {
    id: 1,
    title: "AWS Cloud Practitioner & Solutions Architect",
    content: <SkeletonOne />,
    className: "md:col-span-2",
    thumbnail: "/images/training_one.jpg",
  },
  {
    id: 2,
    title: "Linux & Open-Source DevOps",
    content: <SkeletonTwo />,
    className: "col-span-1",
    thumbnail: "/images/training_two.jpg",
  },
  {
    id: 3,
    title: "Machine Learning & AI on AWS",
    content: <SkeletonThree />,
    className: "col-span-1",
    thumbnail: "/images/training_four.jpg",
  },
  {
    id: 4,
    title: "Kubernetes & Cloud Native",
    content: <SkeletonFour />,
    className: "md:col-span-2",
    thumbnail: "/images/training_three.jpg",
  },
];
